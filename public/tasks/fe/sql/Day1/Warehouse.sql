use warehouse;

create table warehousetable(
    id int not null,
    warehouseName varchar(40) not null,
    warehousePortNumber int UNIQUE,
    warehouseLocation VARCHAR(50) not NULL,
    warehousePrice BIGINT not null,
    warehouseArea INT NOT NULL,
    status BOOLEAN DEFAULT TRUE,
    createdDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    createdBy VARCHAR(20) DEFAULT 'admin',
    updatedDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedBy VARCHAR(20) DEFAULT 'admin'

);

create table productTable(
    id INT not NULL,
    product_name VARCHAR(35) NOT NULL,
    quantity SMALLINT ,
    price int NOT null,
    productCategory CHAR NOT NULL,
    product_upc int UNIQUE,
    productAddDate DATE,
    createdDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    createdBy VARCHAR(20) DEFAULT 'admin',
    updatedDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedBy VARCHAR(20) DEFAULT 'admin'


);