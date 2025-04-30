# API Specification

## Endpoints
**A List Holding cost of all product**

GET `{{baseUrl}}/api/v1/stock-sv/cost`

**Sample Response**
```json
[
    {
        "productId": 2,
        "name": "Pen Blue Ink",
        "holdingCostPerUnit": 0.3,
        "category": null
    },
    {
        "productId": 3,
        "name": "Stapler Mini",
        "holdingCostPerUnit": 2.0,
        "category": null
    },
    {
        "productId": 1,
        "name": "Notebook A5",
        "holdingCostPerUnit": 1.5,
        "category": null
    }
]
```

---
**B List all products**

GET `{{baseUrl}}/api/v1/stock-sv/product/list`

**Sample Response**
```json
[
    {
        "productId": 2,
        "name": "Pen Blue Ink",
        "quantity": "250"
    },
    {
        "productId": 3,
        "name": "Stapler Mini",
        "quantity": "75"
    },
    {
        "productId": 1,
        "name": "Notebook A5",
        "quantity": "67"
    }
]
```

---
**C Request item By single element**

POST `{{baseUrl}}/api/v1/stock-sv/stock/req-item`

**Sample Request**
```json
{
    "productid": 1,
    "quantity": 1
}
```