const backEndHttp = 'http://localhost:8082';



const App = () => {
    let [loading,setLoading] = React.useState(true);
    const jsonExample =  {
        "departments": {
            "departmentId": 1,
            "departmentName": "Stock"
        },
        "departmentParts": [
            {
                "departmentId": 1,
                "partId": 4,
                "maximumPerPaid": 150000.0,
                "allRemainingBalance": 234805.34,
                "partName": "อุปกรณ์คอมพิวเตอร์"
            },
            {
                "departmentId": 1,
                "partId": 1,
                "maximumPerPaid": 45000.0,
                "allRemainingBalance": 124185.24,
                "partName": "อุปกรณ์สำนักงาน"
            },
            {
                "departmentId": 1,
                "partId": 2,
                "maximumPerPaid": 70000.0,
                "allRemainingBalance": 348015.0,
                "partName": "เครื่องเขียน"
            },
            {
                "departmentId": 1,
                "partId": 3,
                "maximumPerPaid": 50000.0,
                "allRemainingBalance": 244804.62,
                "partName": "อุปกรณ์จัดเก็บ"
            }
        ]
    };
    const jsonExample2 =  {
        "departments": {
            "departmentId": 2,
            "departmentName": "Human Resource"
        },
        "departmentParts": [
            {
                "departmentId": 2,
                "partId": 1,
                "maximumPerPaid": 90000.0,
                "allRemainingBalance": 974510.0,
                "partName": "บริหาร"
            },
            {
                "departmentId": 2,
                "partId": 2,
                "maximumPerPaid": 80000.0,
                "allRemainingBalance": 754120.0,
                "partName": "พนักงาน"
            }
        ]
    };

    const [list, setList] = React.useState([]);

    React.useEffect(() => {
        const loadData = async () => fetch(backEndHttp + '/dom/all')
            .then(response => response.json())
            .then(data => {
                
                setList(prev => [...prev, ...data]);
                setLoading(p=>false);
            })
            .catch(err => {
                console.log("Entering Frontend dev only mode");
                setList(prev => [...prev, jsonExample, jsonExample2, jsonExample]);
                setLoading(p=>false);
            });

        loadData();
    }, [])

    return (<>
    <div className="header">
        <a href="./log.html">ประวัติการเบิกงบ</a>
    </div>
        {loading && <h2 style={{color:"white"}}>Loading...</h2>}
        <div className="flex-container">
            {list.sort((a,b) => a.departments.departmentId - b.departments.departmentId).map((item) => <Card item={item} key={item.departments.departmentId} />)}
        </div>
    </>
        
    );
};


const Card = ({ item }) => {
    let [showDescription, setShowDescription] = React.useState(false);

    let departmentName = item.departments.departmentName;
    return <>
        <div className="card" >
            <div className="uppercard">
                <h1>แผนก: {departmentName} (Department ID : {item.departments.departmentId})</h1>


                <button className="departments-button" onClick={() => { setShowDescription(prev => !prev) }}>
                    {showDescription ? "ซ่อนรายละเอียด" : "แสดงรายละเอียด"}</button>
            </div>
            {
                showDescription &&
                <>
                <div className="lowercard">
                    {showDescription && item.departmentParts.sort((a,b) => a.partId - b.partId).map(parts => <Parts parts={parts} />)}
                    <h2>
                        งบคงเหลือทั้งหมด {item.departmentParts.map(a => a.allRemainingBalance).reduce((a, b) => a + b).toLocaleString()} บาท
                    </h2>
                </div>
                <button className="homepage-button" onClick={()=>{handleHomepage(departmentName);}}>เข้าสู่หน้าหลัก {departmentName}</button>
                </>
            }

        </div>
    </>
}
const handleHomepage = departmentName => {
    if(departmentName != "Stock"){
        window.alert(departmentName + " Not available");
    }
    else{
        window.location.href = './stock.html';
    }
}

const Parts = ({ parts }) => <>
    <div className="parts-container">
        <div className="part-flex-items" style={{ display: "flex", justifyContent: "flex-start" }}>
            <h3>
                ภาคส่วน : {parts.partName} (Part ID: {parts.partId})
            </h3>
        </div>
        <div className="part-flex-items" style={{ display: "flex", justifyContent: "center" }}>
            <h4>ยอดเบิกสูงสุดต่อรอบ : {parts.maximumPerPaid.toLocaleString()} บาท</h4>
        </div>
        <div className="part-flex-items" style={{ display: "flex", justifyContent: "flex-end" }}>

            <h4>งบคงเหลือ : {parts.allRemainingBalance.toLocaleString()} บาท</h4>
        </div>

    </div>
</>
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />)