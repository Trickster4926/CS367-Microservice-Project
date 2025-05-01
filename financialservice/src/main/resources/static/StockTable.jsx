const backEndHttp = 'http://localhost:8082';


const StockTable = () => {
    let [loading, setLoading] = React.useState(true);
    let [stockTableList, setStockTableList] = React.useState([]);

    let listExample = [{
        "productId": 9,
        "name": "เครื่องคิดเลขวิทยาศาสตร์",
        "holdingCostPerUnit": 15.0,
        "category": "อุปกรณ์สำนักงาน"
    },
    {
        "productId": 10,
        "name": "สายชาร์จ USB-C",
        "holdingCostPerUnit": 4.0,
        "category": "อุปกรณ์คอมพิวเตอร์"
    },
    {
        "productId": 11,
        "name": "แผ่นรองเมาส์",
        "holdingCostPerUnit": 2.25,
        "category": "อุปกรณ์คอมพิวเตอร์"
    }];
    React.useEffect(()=>{
        let loadData = async () => fetch(backEndHttp+"/dom/stock/cost")
        .then(response=>response.json())
        .then(data=>{
            setLoading(false);
            setStockTableList(prev=>[...prev,...data]);
        })
        .catch(err=>{
            console.log("open front-end only");
            console.log(err);
            setLoading(false);
            setStockTableList(prev=>[...prev,...listExample]);
        })
        loadData();

    },[]);

   return <>
   <div className="header">
            <a href="./stock.html" style={{marginRight:"1em"}}>หน้าเบิกสินค้า</a>
            
            <a href="./index.html">กลับหน้าหลัก</a>
        </div>
   {loading && <h1>Loading...</h1>}
   <div style={{margin:"15px"}}>
   <h1>ตารางราคาต้นทุนสินค้า</h1>
    <table border={"2px"}>
        
            <th>ID สินค้า</th>
            <th>ชื่อสินค้า</th>
            <th>ราคาต้นทุน (บาท)</th>
            <th>หมวดหมู่</th>
        

        {stockTableList.sort((a,b)=>a.productId-b.productId).map(item=><tr>
            <td>{item.productId}</td>
            <td>{item.name}</td>
            <td>{item.holdingCostPerUnit}</td>
            <td>{item.category}</td>
        </tr>)}
        
    </table>
    </div>
    </>

}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<StockTable />);
