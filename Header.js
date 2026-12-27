function Header({ search, setSearch, totalCount, onOpenCart }) {
    return (
        <div id="header">
            <div className="main-header">
                <div className="top-bar">
                    <span>Save More on App | Sell on Daraz | Help &amp; Support</span>
                </div>
            </div>
            <div className="logo-container">
                <div className="logo">
                    <img src="daraz-logo.png" alt="Daraz Logo" width="130" height="150" />
                </div>
                <h4 className="logo-heading">DARAZ</h4>
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button type="button" className="cart-btn" onClick={onOpenCart}>
                    Cart ({totalCount})
                </button>
            </div>
        </div>
    );
}

export default Header;