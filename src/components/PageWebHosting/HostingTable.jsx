export function ResellerComparisonTable() {
    const tableData = [
        { feature: 'Web Space', sanctuary: '500 MB', obituary: '750 MB', cemetery: '1500 MB', midnight: '3000 MB' },
        { feature: 'Bandwidth / Bulan', sanctuary: 'Unmetered', obituary: 'Unmetered', cemetery: 'Unmetered', midnight: 'Unmetered' },
        { feature: 'Addon Domain', sanctuary: '1', obituary: '4', cemetery: '10', midnight: '25' },
        { feature: 'Total Domain Allowed', sanctuary: '2', obituary: '5', cemetery: '11', midnight: '26' },
        { feature: 'Biaya Set up', sanctuary: 'Free', obituary: 'Free', cemetery: 'Free', midnight: 'Free'},
        { feature: '24/7 Emergency Support', sanctuary: true, obituary: true, cemetery: true, midnight: true },
        { feature: 'Garansi 14 Hari', sanctuary: true, obituary: true, cemetery: true, midnight: true },
        { feature: 'Backup Harian', sanctuary: true, obituary: true, cemetery: true, midnight: true },
        { feature: 'Backup Mingguan', sanctuary: true, obituary: true, cemetery: true, midnight: true },
        { feature: 'Instant Account Set up', sanctuary: true, obituary: true, cemetery: true, midnight: true },
        { feature: 'Harga/Bulan', sanctuary: true, obituary: true, cemetery: true, midnight: true },
    ];

    const renderCell = (val) => {
        if (typeof val === 'boolean' && val) {
            return (
                <span className="check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                </span>
            );
        }
        return val;
    };
    return (
        <section className="reseller-table-section">
            <div className="container">
                <div className="reseller-table-wrapper">
                    <table className="reseller-comp-table">
                        <thead>
                            <tr>
                                <th>Fitur Umum Paket</th>
                                <th>Dawn</th>
                                <th>Dusk</th>
                                <th>Night</th>
                                <th>Midnight</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tableData.map((row, idx) => (
                                <tr key={idx}>
                                    <td>{row.feature}</td>
                                    <td>{renderCell(row.sanctuary)}</td>
                                    <td>{renderCell(row.obituary)}</td>
                                    <td>{renderCell(row.cemetery)}</td> 
                                    <td>{renderCell(row.midnight)}</td>
                                </tr>
                            ))}
                            <tr className="price-row">
                                <td>Harga / Bulan</td>
                                <td>Rp 13.500</td>
                                <td>Rp 20.000</td>
                                <td>Rp 40.000</td>
                                <td>Rp 80.000</td>
                            </tr>
                            <tr className="btn-row">
                             <td></td>
                             <td>
                                <a 
                                    href="https://www.dracoola.com/linuxhosting.php"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="reseller-table-btn"
                                > Pilih Paket
                                </a>
                                </td>
                                 <td>
                                <a 
                                    href="https://www.dracoola.com/linuxhosting.php"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="reseller-table-btn"
                                > Pilih Paket
                                </a>
                                </td>
                                 <td>
                                <a 
                                    href="https://www.dracoola.com/linuxhosting.php"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="reseller-table-btn"
                                > Pilih Paket
                                </a>
                                </td>
                                 <td>
                                <a 
                                    href="https://www.dracoola.com/linuxhosting.php"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="reseller-table-btn"
                                > Pilih Paket
                                </a>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>  
        </section>
    );
}