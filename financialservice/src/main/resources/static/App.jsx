const backEndHttp = 'http://localhost:8080';


const partDict = {
    1: {
        1: "Utility",
        2: "Durable articles",
        3: "Stationery"
    },
    4: {
        1: "Electric",
        2: "Computer",
    },
    2: {
        1: "New employee",
        2: "Old employee"
    },
    3: {
        1: "Online",
        2: "Onsite"
    }
}

const departmentIdDict = {
    1: "Stock",
    4: "Engineer",
    2: "Human Resourse",
    3: "Infomation Technology"

}

const App = () => {
    const jsonExample = {
        "departments": {
            "departmentId": 1,
            "departmentName": "Stock"
        },
        "departmentParts": [
            {
                "departmentId": 1,
                "partId": 1,
                "maximumPerPaid": 45000.0,
                "allRemainingBalance": 124190.24
            },
            {
                "departmentId": 1,
                "partId": 2,
                "maximumPerPaid": 70000.0,
                "allRemainingBalance": 348024.0
            },
            {
                "departmentId": 1,
                "partId": 3,
                "maximumPerPaid": 50000.0,
                "allRemainingBalance": 244812.62
            }
        ]
    };
    const jsonExample2 = {
        "departments": {
            "departmentId": 4,
            "departmentName": "Engineer"
        },
        "departmentParts": [
            {
                "departmentId": 4,
                "partId": 1,
                "maximumPerPaid": 45000.0,
                "allRemainingBalance": 124190.24
            },
            {
                "departmentId": 4,
                "partId": 2,
                "maximumPerPaid": 70000.0,
                "allRemainingBalance": 348024.0
            }
        ]
    };

    const [list, setList] = React.useState([]);

    React.useEffect(() => {
        const loadData = async () => fetch(backEndHttp + '/dom/all')
            .then(response => response.json())
            .then(data => {
                
                setList(prev => [...prev, ...data , jsonExample]);
            })
            .catch(err => {
                console.log("Entering Frontend dev only mode");
                setList(prev => [...prev, jsonExample, jsonExample2, jsonExample]);
            });

        loadData();
    }, [])

    return (
        <div className="flex-container">
            {list.map((item) => <Card item={item} />)}
        </div>
    );
};


const Card = ({ item }) => {
    let [showDescription, setShowDescription] = React.useState(false);
    return <>
        <div className="card" >
            <div className="uppercard">
                <h1>แผนก: {item.departments.departmentName} (Department ID : {item.departments.departmentId})</h1>


                <button className="departments-button" onClick={() => { setShowDescription(prev => !prev) }}>
                    {showDescription ? "ซ่อนรายละเอียด" : "แสดงรายละเอียด"}</button>
            </div>
            {
                showDescription &&
                <div className="lowercard">
                    {showDescription && item.departmentParts.map(parts => <Parts parts={parts} />)}
                    <h2>
                        งบคงเหลือทั้งหมด {item.departmentParts.map(a => a.allRemainingBalance).reduce((a, b) => a + b).toLocaleString()} บาท
                    </h2>
                </div>
            }

        </div>
    </>
}

const Parts = ({ parts }) => <>
    <div className="parts-container">
        <div className="part-flex-items" style={{ display: "flex", justifyContent: "flex-start" }}>
            <h3>
                ภาคส่วน : {partDict[parts.departmentId][parts.partId]} (Part ID: {parts.partId})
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