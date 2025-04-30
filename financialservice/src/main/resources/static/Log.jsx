const backEndHttp = 'http://localhost:8082';


const Log = () => {
    let [loading, setLoading] = React.useState(true);
    let [logList, setLogList] = React.useState([]);

    let logExample = [{
        "departmentName": "Stock",
        "partName": "อุปกรณ์สำนักงาน",
        "requestId": 19,
        "departmentId": 1,
        "timeRequest": "2025-04-30T20:26:25.020+00:00",
        "totalRequest": 69.0,
        "partId": 1
    },
    {
        "departmentName": "Stock",
        "partName": "เครื่องเขียน",
        "requestId": 20,
        "departmentId": 1,
        "timeRequest": "2025-04-30T20:26:25.028+00:00",
        "totalRequest": 42.25,
        "partId": 2
    },
    {
        "departmentName": "Stock",
        "partName": "อุปกรณ์จัดเก็บ",
        "requestId": 21,
        "departmentId": 1,
        "timeRequest": "2025-04-30T20:26:25.035+00:00",
        "totalRequest": 13.0,
        "partId": 3
    }];
    React.useEffect(() => {
        let loadData = async () => fetch(backEndHttp + '/dom/log/all')
            .then(response => response.json())
            .then(data => {
                setLogList(prev => [...prev, ...data]);
                setLoading(false);
            })
            .catch(err => {
                console.log("Entering Frontend dev only mode");
                setLogList(prev => [...prev, ...logExample,...logExample]);
                setLoading(false);
            });
        loadData();
    }, []);
    return (<>
        <div className="header">
            <a href="./index.html">กลับหน้าหลัก</a>
        </div>
        {loading && <h2 style={{ color: "white" }}>Loading...</h2>}
        <div className="log-container">
            {
                logList.sort((a,b)=>{
                    let timeA = new Date(a.timeRequest);
                    let timeB = new Date(b.timeRequest);
                    return timeB - timeA;
                }).map(log => <Card log={log} />)
            }
        </div>

    </>);
}

const Card = ({ log }) => {
    const gmt7Date = new Date(log.timeRequest);


    // Extract parts
    const day = String(gmt7Date.getDate()).padStart(2, '0');
    const month = String(gmt7Date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
    const year = gmt7Date.getFullYear();

    const hours = String(gmt7Date.getHours()).padStart(2, '0');
    const minutes = String(gmt7Date.getMinutes()).padStart(2, '0');
    const seconds = String(gmt7Date.getSeconds()).padStart(2, '0');

    // Format as DD/MM/YYYY HH:MM:SS
    const formatted = `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
    return <>
        <div className="log-card">
            <h2>แผนก: {log.departmentName}</h2>
            <h2>ภาคส่วน: {log.partName}</h2>
            <h2>จำนวนเงิน: {log.totalRequest} บาท</h2>
            <h3>วันที่เบิกงบ: {formatted}</h3>
        </div>
    </>

}


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Log />);

