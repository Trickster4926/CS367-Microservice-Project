const backEndHttp = 'http://localhost:8082';


const Stock = () => {
    let [loading,setLoading] = React.useState(true);
    let [stockList,setStockList] = React.useState([]);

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
        }
    ];

    React.useEffect(() => {
        const loadData = async () => fetch(backEndHttp+'/dom/stock/all')
        .then(response=>response.json())
        .then(data=>{
            setStockList(prev => [...prev,...data]);
            setLoading(false);
        })
        .catch(err=>{
            console.log("Open frontend-only mode");
            console.log(err);
            setStockList(prev => [...prev , ...stockExample]);
            setLoading(false);
        })
        loadData();
    }, []);

    return <>
        <h1 style={{ color: 'white' }}>Hello stock</h1>
        {loading && <h1>Loading...</h1>}
        {stockList.map(item=>JSON.stringify(item))}
    </>;
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Stock />);

