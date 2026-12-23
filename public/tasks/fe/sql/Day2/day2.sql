-- part1
-- task1
create database college_db;
use college_db;

create table student(
	student_id int primary key auto_increment,
    name varchar(20) not null,
    age int,
    email varchar(25) unique,
    course varchar(15),
    fees int,
    admissionDate timestamp default current_timestamp
);
rename table student to student_details;
alter table student_details add user_mobile varchar(20)  after email;



-- task2
use college_db;
create table employess(
 employee_id int primary key auto_increment,
 username varchar(25),
 salary int ,
 department varchar(10),
 joining_date date ,
 city varchar(30)
);


alter table employess rename column username to employee_name ;
alter table employess modify salary decimal(12,2);
alter table employess add email varchar(20) after employee_name ;

-- task 3

create table products(
product_id int unique,
product_name varchar(50),
price int default 99,
category varchar(30),
stock int check(stock>0) ,
manufacturing_date date
);

rename table products to product_details;
alter table product_details rename column price to product_price;
alter table product_details drop column manufacturing_date;
-- task 4

create table paitents(
patient_id int , 
patient_name varchar(50),
age int ,
gender varchar(10),
disease varchar(100) default "general disease",
admission_date date,
doctor_name varchar(50)
);

alter table paitents rename column disease to daigonsis ;
alter table paitents add contact_number varchar(120) after patient_name;
alter table paitents modify patient_name varchar(150);

rename table paitents to paitents_records;


-- task 5

create table courses(
course_id int not null, 
course_name varchar(120) ,
duration int default 3,
fees int check(fees>0), 
trainer_name varchar(25),
start_date date 
);

alter table courses add course_status boolean default true after start_date;
alter table courses rename column trainer_name to instructor_name;
alter table courses modify duration varchar(10) default "3 months";
alter table courses drop column start_date;

-- part 2
-- task6
  
  create table customers(
  
  customer_id int primary key auto_increment,
  name varchar(120) not null,
  email varchar(20),
  city varchar(10) default "chennai",
  age int check (age>16), 
  registration_date timestamp default current_timestamp
  
  );
  
  
  insert into customers (name, email, age) values ("dhinesh", "dhinesh@123" , 20),("dhinesh", "dhinesh@123" , 20),("dhinesh", "dhinesh@123" , 20),("dhinesh", "dhinesh@123" , 20),("dhinesh", "dhinesh@123" , 20),("dhinesh", "dhinesh@123" , 20),("dhinesh", "dhinesh@123" , 20),("dhinesh", "dhinesh@123" , 20),("dhinesh", "dhinesh@123" , 20),("dhinesh", "dhinesh@123" , 20);
  insert into customers (name, email, age )  values("dhinesh", "dhinesh@123" , 20),("dhinesh", "dhinesh@123" , 20);
  insert into customers (name) values("ajith");
  
-- task 7

use college_db;
create table staff (
staff_ID int primary key auto_increment,
name varchar(120) , 
department varchar(15),
salary int,
city varchar(40)
);

insert into staff (name, department, salary, city) values("Dhinesh","It",35000, "Tvm"),("sarjith","sales",37000, "hyd"),("dhanush","finance",75000, "Tvm"),("aravind","arts",34000, "ap"),("rajini","finace",85000, "pan IND"),("kamal","It",39000, "kovai"),("vijay","sales",45000, "chennai"),("ajith","it",35000, "Tvm");

select * from staff;

update staff set salary = 45000 where staff_id = 3;

update staff set department ="it" where staff_id = 5;
SET SQL_SAFE_UPDATES = 0;
update staff set salary = salary+5000 where department= "it";
update staff set city = "chennai" where salary > 30000;
SET SQL_SAFE_UPDATES = 1;
-- task 8
create table orders (
    order_id int primary key,
    customer_name varchar(100),
    product_name varchar(100),
    quantity int,
    price decimal(10,2),
    order_date date
);

insert into orders values
(1, 'dhinesh', 'laptop', 2, 55000, '2026-11-01'),
(2, 'arun', 'mouse', 1, 400, '2026-11-02'),
(3, 'kumar', 'keyboard', 3, 800, '2026-11-03'),
(4, 'bala', 'monitor', 2, 12000, '2026-11-04'),
(5, 'ravi', 'usb cable', 1, 200, '2026-11-05'),
(6, 'vijay', 'headphones', 4, 450, '2026-11-06'),
(7, 'ajay', 'mobile', 2, 18000, '2026-11-07'),
(8, 'surya', 'pen drive', 5, 600, '2026-11-08'),
(9, 'mani', 'charger', 3, 350, '2026-11-09'),
(10, 'praveen', 'tablet', 1, 15000, '2026-11-10');


delete from orders
where order_id = 4;

delete from orders
where quantity < 2;


delete from orders
where price < 500 and quantity < 5;


select * from orders;


-- part 3 
-- task 9

create database library_db;
use library_db;
create table books(
book_ID int primary key auto_increment, 
book_name varchar(50),
author varchar(30), 
price int ,
published_date date

);

insert into books (book_name, author, price, published_date)
values
('the alchemist', 'paulo coelho', 350, '1988-04-15'),
('wings of fire', 'apj abdul kalam', 250, '1999-01-01'),
('harry potter', 'j.k. rowling', 500, '1997-06-26'),
('the great gatsby', 'f. scott fitzgerald', 400, '1925-04-10'),
('rich dad poor dad', 'robert kiyosaki', 300, '1997-04-08');

select * from books;

truncate table books;
select * from books;