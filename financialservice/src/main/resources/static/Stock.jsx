const backEndHttp = 'http://localhost:8082';


const Stock = () => {
    let [loading, setLoading] = React.useState(true);
    let [stockList, setStockList] = React.useState([]);

    let stockExample = [
        {
            "productId": 4,
            "name": "ปากกาลูกลื่น",
            "quantity": "120"
        },
        {
            "productId": 6,
            "name": "แฟ้มเอกสาร 2 ห่วง",
            "quantity": "50"
        },
        {
            "productId": 5,
            "name": "ปากกาลูกลื่น",
            "quantity": "120"
        },
        {
            "productId": 7,
            "name": "แฟ้มเอกสาร 2 ห่วง",
            "quantity": "50"
        }
    ];

    React.useEffect(() => {
        const loadData = async () => fetch(backEndHttp + '/dom/stock/all')
            .then(response => response.json())
            .then(data => {
                setStockList(prev => [...prev, {
                    "productId": 1,
                    "name": "ทดลองการส่งผิดพลาด",
                    "quantity": "35"
                }, ...data]);
                setLoading(false);
            })
            .catch(err => {
                console.log("Open frontend-only mode");
                console.log(err);
                setStockList(prev => [...prev, ...stockExample]);
                setLoading(false);
            })
        loadData();
    }, []);

    return <>
        <div className="header">
            <a href="./stockTable.html" style={{marginRight:"1em"}}>ตรวจสอบต้นทุน</a>
            
            <a href="./index.html">กลับหน้าหลัก</a>
        </div>
        <h1 style={{ color: 'white', margin: "15px" }}>บริการระบบคงคลัง(Stock)</h1>
        {loading && <h1>Loading...</h1>}
        <div className="stock-container">
            {stockList.sort((a, b) => a.productId - b.productId).map(item => <Card item={item} key={item.productId} />)}
        </div>

    </>;
}

const Card = ({ item }) => {
    let [amount, setAmount] = React.useState(1);

    const handleMinusClick = () => {
        if (amount > 1) {
            setAmount(prev => prev - 1);
        }

    }
    const handlePlusClick = () => {
        if (amount < item.quantity) {
            setAmount(prev => prev + 1);
        }
    }
    const handleRequest = (item) => {
        const body = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                "productid": item.productId,
                "quantity": amount
            })
        };

        fetch(backEndHttp + "/dom/stock/request", body)
            .then(async response => {
                const bodyText = await response.text();
                if (response.ok) {
                    window.alert("Request Success");
                    location.reload(true);
                }
                else if (response.status == 404) {
                    window.alert(bodyText);
                }
                else{
                    throw new Error("Internal Server Error");
                }
            })
           
            .catch(err => {
                window.alert("Fetch failed Request not sent Please try again " + err);

            }
            )
    }
    return <>
        <div className="stock-card">
            <div className="top-stock-card">
                <h2>{item.name}</h2>
            </div>
            <div className="bottom-stock-card">
                <h3>คงเหลือ {item.quantity}</h3>
                {
                    item.quantity > 0 ? <div className="amount-container">
                    <button className="add-sub-button" onClick={handleMinusClick}> - </button>
                    <div className="amount">{amount}</div>
                    <button className="add-sub-button" onClick={handlePlusClick}> + </button>
                    <button className="departments-button" onClick={() => { handleRequest(item) }}>ขอเบิกสินค้า</button>
                </div> : <div style={{display:"flex" , alignItems : "center"}}>{"Out of Stock"}</div> 
                }
                

            </div>

        </div>
    </>
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Stock />);

