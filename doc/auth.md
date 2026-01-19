
# rutas para las autenticaciones

## recordar usar el token en todas las rutas

### creacion de la empresa

POST -> http://localhost:5000/api/auth/register

```JSON
{
  "email": "dueño@axsoft.com",
  "password": "password123",
  "factoryName": "Frutería Familiar",
  "taxId": "900123456-1"
}
```

### creacion de usuario

POST -> http://localhost:5000/api/auth/login

```JSON
{
  "email": "dueño@axsoft.com",
  "password": "password123"
}
```

### creacion de empleado

POST -> http://localhost:5000/api/auth/create-employee

```JSON
{
  "email": "empleado1@axsoft.com",
  "password": "empleadoPass123",
  "role": "usuario" 
}
```

### ver perfil propio

GET -> http://localhost:5000/api/auth/profile

### Actualizacion de perfil

POST -> http://localhost:5000/api/auth/update-me

```JSON
{
  "email": "nuevo_email@axsoft.com"
}
```

### actualizacion de empresa

POST -> http://localhost:5000/api/auth/update-factory

```JSON
{
  "name": "Frutería Axsoft Premium",
  "taxId": "12345678-9"
}
```