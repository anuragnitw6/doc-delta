import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ({ items }) {
    const [openId, setOpenId] = useState(0);

    return (
        <section className="faq-section">
            <h2>Frequently Asked Questions</h2>
            <div className="faq-container">
                {items.map((item, idx) => (
                    <div key={idx} className="faq-item">
                        <button
                            className="faq-header"
                            onClick={() => setOpenId(openId === idx ? -1 : idx)}
                        >
                            <span>{item.q}</span>
                            <ChevronDown
                                size={20}
                                className={openId === idx ? 'open' : ''}
                            />
                        </button>
                        {openId === idx && (
                            <div className="faq-content">
                                {typeof item.a === 'string' ? (
                                    <p>{item.a}</p>
                                ) : (
                                    item.a
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
