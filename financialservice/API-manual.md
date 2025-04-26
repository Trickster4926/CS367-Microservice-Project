# API for finance
GET `http://localhost:8080/api/v1/fin-sv/budget/stock`
```JSON
[
    {
        "departmentId": 1,
        "partId": 1,
        "maximumPerPaid": 45000.0,
        "allRemainingBalance": 124215.24
    },
    {
        "departmentId": 1,
        "partId": 2,
        "maximumPerPaid": 70000.0,
        "allRemainingBalance": 348060.0
    },
    {
        "departmentId": 1,
        "partId": 3,
        "maximumPerPaid": 50000.0,
        "allRemainingBalance": 244844.62
    }
]
```

POST `http://localhost:8080/api/v1/fin-sv/stock/pay`

Body
```JSON
[
    {
        "id" : 1,
        "payRequest" : 10
    },
    {
        "id" : 2,
        "payRequest" : 9
    },
    {
        "id" : 3,
        "payRequest" : 8
    }

]
```