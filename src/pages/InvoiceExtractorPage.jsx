import { useMemo, useState } from "react";
import { DownloadCloud, FileText, Sparkles, AlertTriangle } from "lucide-react";
import * as XLSX from "xlsx";
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist/legacy/build/pdf";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import Tesseract from "tesseract.js";
import InvoiceUploadCard from "../components/InvoiceUploadCard";

GlobalWorkerOptions.workerSrc = pdfWorker;

const parseNumber = (value) => {
    const num = Number(String(value).replace(/[^0-9.]/g, ""));
    return Number.isFinite(num) ? num : 0;
};

const extractInvoiceData = (text, fileName) => {
    const normalized = text.replace(/\r\n/g, "\n").replace(/\s+$/gm, "").trim();
    const lines = normalized.split(/\n+/).map((line) => line.trim()).filter(Boolean);
    const joined = lines.join(" ");

    const findFirst = (regex) => {
        const match = joined.match(regex);
        return match ? match[1].trim() : "";
    };

    const invoiceNumber = findFirst(/invoice\s*(?:no\.?|number|#)[:\s]*([A-Z0-9\-_/]+)/i) ||
        findFirst(/ref[:\s]*([A-Z0-9\-_/]+)/i);

    const dateString = findFirst(/(?:invoice\s*date|date)[:\s]*([0-9]{1,2}[/. -][0-9]{1,2}[/. -][0-9]{2,4}|[0-9]{4}-[0-9]{2}-[0-9]{2})/i) ||
        findFirst(/date[:\s]*([A-Z][a-z]{2,9}\s+[0-9]{1,2},?\s+[0-9]{4})/i);

    const vendor = findFirst(/(?:vendor|supplier|bill from|from)[:\s]*([A-Z0-9&.,\s-]{3,60})/i) ||
        (lines.length > 0 ? lines[0] : "Unknown Vendor");

    const amountMatch = joined.match(/(?:grand\s*total|total\s*amount|amount\s*due|invoice\s*total|net\s*total|total)[:\s]*[₹$]?\s*([0-9,]+(?:\.[0-9]{1,2})?)/i);
    const amount = parseNumber(amountMatch?.[1] || "");

    const gstMatch = joined.match(/(?:gst|tax)[:\s]*([0-9]{1,2}(?:\.[0-9]+)?)%?/i);
    const gst = parseNumber(gstMatch?.[1] || "");

    const itemLines = lines.filter((line) => {
        return /\d+[.,]?\d{2}/.test(line) && !/total|subtotal|gst|tax|invoice|balance|due/i.test(line);
    });

    const items = itemLines.slice(0, 8).map((line) => {
        const match = line.match(/(.+?)\s+([0-9,]+(?:\.[0-9]{1,2})?)$/);
        if (match) {
            return {
                name: match[1].trim(),
                price: parseNumber(match[2]),
            };
        }
        return {
            name: line,
            price: 0,
        };
    });

    const totalFromItems = items.reduce((sum, item) => sum + item.price, 0);
    const finalAmount = amount || totalFromItems || 0;

    return {
        fileName,
        invoice_number: invoiceNumber || fileName,
        date: dateString || "Unknown",
        vendor: vendor || "Unknown",
        amount: finalAmount,
        gst: gst || 0,
        items,
        rawText: normalized,
    };
};

const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2,
    }).format(value);
};

const extractTextFromPdf = async (file) => {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await getDocument({ data: arrayBuffer }).promise;
    let text = "";
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
        const page = await pdf.getPage(pageNumber);
        const content = await page.getTextContent();
        text += content.items.map((item) => item.str).join(" ") + "\n";
    }
    return text;
};

const extractTextFromImage = async (file, onProgress) => {
    const result = await Tesseract.recognize(file, "eng", {
        logger: (progress) => {
            if (progress?.status === "recognizing text") {
                onProgress?.(Math.round(progress.progress * 100));
            }
        },
    });
    return result.data.text;
};

const groupBy = (array, keyFn) => {
    return array.reduce((acc, item) => {
        const key = keyFn(item);
        acc[key] = acc[key] || [];
        acc[key].push(item);
        return acc;
    }, {});
};

const getMonthKey = (date) => {
    const cleaned = new Date(date);
    if (Number.isNaN(cleaned.getTime())) return "Unknown";
    return `${cleaned.getFullYear()}-${String(cleaned.getMonth() + 1).padStart(2, "0")}`;
};

export default function InvoiceExtractorPage() {
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [message, setMessage] = useState("Ready to extract invoices.");
    const [activeTab, setActiveTab] = useState("overview");

    const runExtraction = async (files) => {
        setLoading(true);
        setInvoices([]);
        setProgress(0);
        setMessage("Reading files...");

        const results = [];
        for (let index = 0; index < files.length; index += 1) {
            const file = files[index];
            setMessage(`Processing ${file.name} (${index + 1}/${files.length})`);
            try {
                let text = "";
                if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
                    text = await extractTextFromPdf(file);
                } else if (file.type.startsWith("image/") || /\.(png|jpe?g|gif)$/i.test(file.name)) {
                    setMessage(`Running OCR on ${file.name}`);
                    text = await extractTextFromImage(file, (value) => setProgress(value));
                } else {
                    text = await file.text();
                }

                const invoice = extractInvoiceData(text, file.name);
                results.push(invoice);
            } catch {
                results.push({
                    fileName: file.name,
                    invoice_number: file.name,
                    vendor: "Extraction failed",
                    date: "Error",
                    amount: 0,
                    gst: 0,
                    items: [],
                    rawText: "",
                });
            }
            setProgress(Math.round(((index + 1) / files.length) * 100));
        }

        setInvoices(results);
        setLoading(false);
        setMessage(`Extracted ${results.length} invoice(s).`);
    };

    const duplicateCount = useMemo(() => {
        const seen = new Set();
        const duplicates = new Set();
        invoices.forEach((invoice) => {
            const key = invoice.invoice_number?.toLowerCase().trim();
            if (!key) return;
            if (seen.has(key)) duplicates.add(key);
            seen.add(key);
        });
        return duplicates.size;
    }, [invoices]);

    const vendorTotals = useMemo(() => {
        const totals = {};
        invoices.forEach((invoice) => {
            const vendorName = invoice.vendor || "Unknown";
            totals[vendorName] = (totals[vendorName] || 0) + (invoice.amount || 0);
        });
        return totals;
    }, [invoices]);

    const totalSpend = useMemo(() => {
        return invoices.reduce((sum, invoice) => sum + (invoice.amount || 0), 0);
    }, [invoices]);

    const monthTotals = useMemo(() => {
        const groups = groupBy(invoices, (invoice) => getMonthKey(invoice.date));
        return Object.entries(groups).map(([month, items]) => ({
            month,
            total: items.reduce((sum, item) => sum + (item.amount || 0), 0),
        })).sort((a, b) => a.month.localeCompare(b.month));
    }, [invoices]);

    const topVendor = useMemo(() => {
        const entry = Object.entries(vendorTotals).sort((a, b) => b[1] - a[1])[0];
        return entry ? { name: entry[0], total: entry[1] } : null;
    }, [vendorTotals]);

    const insights = useMemo(() => {
        const list = [];
        if (monthTotals.length >= 2) {
            const latest = monthTotals[monthTotals.length - 1];
            const previous = monthTotals[monthTotals.length - 2];
            if (previous.total > 0) {
                const change = ((latest.total - previous.total) / previous.total) * 100;
                const trend = change >= 0 ? "increased" : "decreased";
                list.push(`Spending ${trend} by ${Math.abs(change).toFixed(1)}% in ${latest.month}`);
            }
        }
        if (duplicateCount > 0) {
            list.push(`${duplicateCount} duplicate invoice${duplicateCount > 1 ? "s" : ""} detected`);
        }
        if (topVendor) {
            list.push(`Top vendor: ${topVendor.name} (${formatCurrency(topVendor.total)})`);
        }
        if (invoices.some((invoice) => invoice.items.some((item) => /ship|deliver/i.test(item.name)))) {
            list.push("Shipping costs appear on one or more invoices.");
        }
        return list;
    }, [duplicateCount, topVendor, monthTotals, invoices]);

    const handleExportExcel = () => {
        const rawSheet = XLSX.utils.json_to_sheet(
            invoices.map((invoice) => ({
                Invoice: invoice.invoice_number,
                Vendor: invoice.vendor,
                Date: invoice.date,
                Amount: invoice.amount,
                GST: invoice.gst,
                File: invoice.fileName,
            }))
        );

        const summarySheet = XLSX.utils.json_to_sheet([
            { Metric: "Total Spend", Value: totalSpend },
            { Metric: "Top Vendor", Value: topVendor?.name || "N/A" },
            { Metric: "Top Vendor Spend", Value: topVendor?.total || 0 },
            { Metric: "Duplicate Invoices", Value: duplicateCount },
            { Metric: "Invoices Extracted", Value: invoices.length },
        ]);

        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, rawSheet, "Raw Data");
        XLSX.utils.book_append_sheet(workbook, summarySheet, "Summary");
        XLSX.writeFile(workbook, "invoice-extraction.xlsx");
    };

    return (
        <div className="invoice-page">
            <div className="page-header">
                <div>
                    <h1>Invoice Extractor</h1>
                    <p className="page-subtitle">
                        Upload invoices, extract structured fields, compare totals, and export Excel — all inside the browser.
                    </p>
                </div>
                <div className="page-pill">
                    <FileText size={20} />
                    Frontend Only
                </div>
            </div>

            <InvoiceUploadCard onFiles={runExtraction} disabled={loading} />

            <div className="status-panel">
                <div>
                    <strong>Status:</strong> {message}
                </div>
                {loading && (
                    <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${progress}%` }} />
                    </div>
                )}
            </div>

            {invoices.length > 0 && (
                <>
                    <div className="invoice-summary-cards">
                        <div className="summary-card">
                            <strong>Total Spend</strong>
                            <span>{formatCurrency(totalSpend)}</span>
                        </div>
                        <div className="summary-card">
                            <strong>Vendors</strong>
                            <span>{Object.keys(vendorTotals).length}</span>
                        </div>
                        <div className="summary-card">
                            <strong>Duplicates</strong>
                            <span>{duplicateCount}</span>
                        </div>
                        <div className="summary-card">
                            <strong>Invoices</strong>
                            <span>{invoices.length}</span>
                        </div>
                    </div>

                    <div className="invoice-tabs">
                        {[
                            { id: "overview", label: "Overview" },
                            { id: "table", label: "Table" },
                            { id: "insights", label: "Insights" },
                            { id: "export", label: "Export" },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                className={`tab-button ${activeTab === tab.id ? "active" : ""}`}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {activeTab === "overview" && (
                        <section className="overview-panel">
                            <div className="overview-grid">
                                <div className="overview-card">
                                    <span className="overview-label">Top Vendor</span>
                                    <strong>{topVendor?.name || "—"}</strong>
                                    <p>{topVendor ? formatCurrency(topVendor.total) : "No data"}</p>
                                </div>
                                <div className="overview-card">
                                    <span className="overview-label">Monthly trend</span>
                                    <ul>
                                        {monthTotals.map((month) => (
                                            <li key={month.month}>
                                                {month.month}: {formatCurrency(month.total)}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </section>
                    )}

                    {activeTab === "table" && (
                        <section className="table-panel">
                            <div className="table-wrapper">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Invoice</th>
                                            <th>Vendor</th>
                                            <th>Date</th>
                                            <th>Amount</th>
                                            <th>GST</th>
                                            <th>File</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {invoices.map((invoice) => (
                                            <tr key={`${invoice.fileName}-${invoice.invoice_number}`}>
                                                <td>{invoice.invoice_number}</td>
                                                <td>{invoice.vendor}</td>
                                                <td>{invoice.date}</td>
                                                <td>{formatCurrency(invoice.amount)}</td>
                                                <td>{invoice.gst ? `${invoice.gst}%` : "—"}</td>
                                                <td>{invoice.fileName}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    )}

                    {activeTab === "insights" && (
                        <section className="insights-panel">
                            <div className="insights-list">
                                {insights.length > 0 ? (
                                    insights.map((insight, index) => (
                                        <div key={index} className="insight-card">
                                            <Sparkles size={18} />
                                            <p>{insight}</p>
                                        </div>
                                    ))
                                ) : (
                                    <div className="insight-card empty">
                                        <AlertTriangle size={18} />
                                        <p>No insights available yet. Upload more invoices to uncover trends.</p>
                                    </div>
                                )}
                            </div>
                        </section>
                    )}

                    {activeTab === "export" && (
                        <section className="export-panel">
                            <div className="export-card">
                                <div>
                                    <h2>Export analysis</h2>
                                    <p>Download the raw invoice table and summary sheet as an Excel workbook.</p>
                                </div>
                                <button className="primary-btn" onClick={handleExportExcel}>
                                    <DownloadCloud size={18} /> Download Excel
                                </button>
                            </div>
                        </section>
                    )}
                </>
            )}
        </div>
    );
}
