# Frontend - Prueba Técnica 


## Tecnologías utilizadas

- React
- TypeScript
- Vite
- Material UI (MUI)
- Axios

---

## Requisitos

- Node.js 18+
- npm
- Backend API en ejecución

---

## Instalación

```bash
npm install
```

---



## Ejecutar en modo desarrollo

```bash
npm run dev
```

La aplicación se ejecutará normalmente en:

```txt
http://localhost:5173
```

---



## Funcionalidades implementadas

- Listado de tickets
- Filtro de tickets
- Paginación frontend
- Vista detalle de ticket tipo factura
- Edición de información general del ticket
  - Código
  - Fecha
  - Supplier
  - Land
- Eliminación de tickets con diálogo de confirmación
- Gestión de productos/items del ticket
  - Agregar item
  - Editar item
  - Eliminar item
- Importación de archivo Excel
- Diálogos con Material UI
- Resumen de pagos semanales por Supplier

---

## Estructura general

```txt
src/
├── api/
│   ├── axios.ts
│   ├── landApi.ts
│   ├── suppliersApi.ts
│   ├── ticketsApi.ts
│   ├── ticket-itemApi.ts
│   ├── productsApi.ts
│   └── paymentsApi.ts
│
├── components/
│   ├── TicketsTable.tsx
│   └── TicketItemDialog.tsx
├── pages/
│   ├── TicketsPage.tsx
│   ├── TicketDetailPage.tsx
│   ├── TicketEditPage.tsx
│   └── WeeklyPaymentsPage.tsx
│
├── types/
│   └── types.ts
│
├── App.tsx
└── main.tsx
```

---

## Principales pantallas

### Tickets

Permite visualizar los tickets importados desde Excel, aplicar filtros y acceder al detalle de cada registro.


![Listado de tickets](./imagenes/tickets.png)



### Detalle de ticket

Muestra la información del ticket con formato similar a una factura, incluyendo supplier, land, productos y total.

![Detalle de ticket](./imagenes/detalle.png)


### Edición de ticket

Permite modificar la información general del ticket.

![Modificar ticket](./imagenes/modificar.png)

### Gestión de items

Desde el detalle del ticket se pueden agregar, editar y eliminar productos asociados al ticket.

![Agregar producto](./imagenes/agregar.png)


### Pagos semanales

Permite consultar los pagos semanales por Supplier usando año y semana ISO.

Se obtienen los registros agrupados por Supplier, mostrando la cantidad de tickets y el total a pagar.

Además, muestra el detalle de cada ticket al hacer click sobre la fila de la tabla.

![Bonus](./imagenes/bonus.png)

---

### Importar archivo

Permite importar un archivo excel con la misma estructura que el ejemplo para guardar registros en la base de datos y visualizarlos.


![Importar](./imagenes/importar.png)

---





## Consideraciones

- El frontend consume la API del backend mediante Axios.
- Las entidades Supplier, Product y Land se utilizan como catálogos derivados de la importación del Excel.
- El CRUD principal se centra en Tickets y Ticket Items.
- No se utilizó Redux ni una arquitectura compleja para mantener el proyecto simple y entendible.
- Material UI se utilizó para construir una interfaz funcional, limpia y consistente.

---

## Autor

Juan José Ramos Campos
