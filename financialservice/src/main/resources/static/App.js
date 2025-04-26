const backEndHttp = 'http://localhost:8080';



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

    const [list,setList] = React.useState([]);

    React.useEffect(() =>{
        const loadData = async () =>{
            return fetch(backEndHttp+'/dom/all')
            .then(response => response.json())
            .then(data =>{
                setList(prev => [...prev , ...data]);
            })
            .catch(err => {
                setList(prev => [...prev , jsonExample]);
            });
        }
        loadData();
    },[])
    
    return (
        <div className="flex-container">
        {list.map(item =>(
            <>
            <Card item={item}>
            </Card>
            </>
        )
        )}
        </div>
    );
};

const Card = ({item}) =>{
    return <>
        <div className = "card">
            <h1>Name: {item.departments.departmentName}</h1>
            <Parts parts={item.departmentParts} ></Parts>
        </div>
    </>
}

const Parts = ({parts}) =>{
    return <>
        {
            parts.map(part=>(
                <>
                <h2>
                    Part ID : {part.partId}
                </h2>
                <h2>
                    งบประมาณสูงสุดต่อรอบ: {part.maximumPerPaid} บาท
                </h2>
                <h2>
                    เงินคงเหลือ: {part.allRemainingBalance} บาท
                </h2>
                </>
            ))
        }    
        
    </>
}

ReactDOM.render(<App />, document.getElementById('root'));