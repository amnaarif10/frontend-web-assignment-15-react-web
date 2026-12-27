function Footer() {
    return (
        <>
            <div id="footer">
                <div className="footer-container">
                    <div className="footer-card">
                        <h3 className="footer-heading">CUSTOMER CARE</h3>
                        <ul className="footer-list">
                            <li>Help Center</li>
                            <li>How to Buy</li>
                            <li>Corporate &amp; Bulk Purchasing</li>
                            <li>Returns &amp; Refunds</li>
                            <li>Daraz Shop</li>
                            <li>Contact Us</li>
                            <li>Purchase Protection</li>
                            <li>Daraz Pick up Points</li>
                        </ul>
                    </div>

                    <div className="footer-card">
                        <h3 className="footer-heading">DARAZ</h3>
                        <ul className="footer-list">
                            <li>About Daraz</li>
                            <li>Careers</li>
                            <li>Daraz Blog</li>
                            <li>Terms &amp; Conditions</li>
                            <li>Privacy Policy</li>
                            <li>Digital Payments</li>
                            <li>Daraz Mall</li>
                            <li>Daraz Affiliates Program</li>
                        </ul>
                    </div>

                    <div className="footer-card">
                        <h3 className="footer-heading">CONTACT INFO</h3>
                        <p className="contact-text">+92-21-111-327-299</p>
                        <p className="contact-text"><a href="mailto:support@daraz.pk">support@daraz.pk</a></p>
                    </div>

                    <div className="footer-card">
                        <h3 className="footer-heading">FOLLOW US</h3>
                        <h4 className="newsletter-title">JOIN OUR MAILING LIST</h4>
                        <p className="newsletter-desc">
                            Subscribe to our newsletter to get flash sale alerts and voucher updates.
                        </p>
                        <form className="newsletter-form">
                            <label htmlFor="email-input">Email</label>
                            <input type="email" id="email-input" placeholder="Enter your mail address" required />
                        </form>
                    </div>
                </div>
            </div>

            <div id="section">
                <dl className="section-dl">
                    <dt className="section-dt">FLASH SALE CATEGORIES</dt>
                    <dd className="section-dd">Smartphones, Earbuds, Power Banks, Chargers, Smart Watches, Laptop Bags, Home Decor, Lighting</dd>
                </dl>
                <dl className="section-dl">
                    <dt className="section-dt">SHOP BY DEPARTMENT</dt>
                    <dd className="section-dd">Electronics, Fashion, Home &amp; Living, Beauty, Groceries, Sports, Appliances</dd>
                </dl>
                <dl className="section-dl">
                    <dt className="section-dt">HOME &amp; FURNITURE</dt>
                    <dd className="section-dd">Beds, Coffee Tables, Wardrobes, Dressing Tables, Sofas, Office Chairs, Storage Organisers</dd>
                </dl>
                <dl className="section-dl">
                    <dt className="section-dt">POPULAR SEARCHES</dt>
                    <dd className="section-dd">1.1 Sale, Free Delivery, Voucher Deals, Wireless Audio, Kitchen Essentials, Wall Mirrors</dd>
                </dl>
            </div>
        </>
    );
}

export default Footer;