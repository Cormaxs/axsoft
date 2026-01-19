# Ejemplos de ventas

## recordar usar el token bearer

### crear-venta

POST -> http://localhost:5000/api/ventas

```JSON
{
  "descripcion": "Venta 2 porciones de Pollo",
  "montoBruto": 40000,
  "descuento": 2000,
  "montoNeto": 38000,
  "categoria": "Pollo",
  "cantidad": 2,
  "unidadMedida": "porciones",
  "metodoPago": "Efectivo",
  "esCredito": false
}
```

### Ver ventas

GET -> http://localhost:5000/api/ventas