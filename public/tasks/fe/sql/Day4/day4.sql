create database company_db;
use company_db;
show databases;
select database();

create table employees(

emp_id int primary key auto_increment,
emp_name varchar(50),
age int,
gender varchar(10),
department varchar(15),
salary decimal(10,2),
city varchar(20),
joining_date date

);

select * from employees;

alter table employees add email varchar(30) after gender;

alter table employees add phone int after email;

alter table employees modify column emp_name varchar(100); 

rename table employees to staff;
rename table staff to employees;


insert into employees (emp_name, age, gender, department, salary, city, joining_date) values
("Dhinesh Kumar",20,"Male","IT",35000,"Chennai","2026-11-15"),
("Aravind", 22, "Male", "HR", 28000, "Bangalore", "2025-06-10"),
("Kumar", 24, "Male", "IT", 45000, "Chennai", "2024-08-15"),
("Priya", 23, "Female", "Finance", 32000, "Coimbatore", "2025-01-20"),
("Divya", 25, "Female", "HR", 38000, "Madurai", "2023-11-05"),
("Sanjay", 26, "Male", "IT", 55000, "Chennai", "2023-04-12"),
("Sneha", 21, "Female", "Marketing", 25000, "Salem", "2026-02-18"),
("Vijay", 28, "Male", "Finance", 42000, "Bangalore", "2022-09-25"),
("Naveen", 23, "Male", "Marketing", 30000, "Vellore", "2025-12-01"),
("Keerthi", 22, "Female", "IT", 40000, "Tiruvannamalai", "2024-05-14");

insert into employees (emp_name, age, gender, department, salary, city, joining_date)
values ("Bala", 24, "Male", "IT", 42000, "Chennai", "2026-11-15");
insert into employees (emp_name, age, gender, department, salary, city, joining_date)
values
("Rahul", 25, "Male", "IT", 48000, "Chennai", "2025-07-10"),
("Anitha", 23, "Female", "HR", 35000, "Bangalore", "2026-01-15");

select * from employees;

set sql_safe_updates = 0;

update employees set salary = 48000 where emp_name = "aravind";

update employees set department = "HR" where emp_name = "bala";

select * from employees where emp_name = "bala";

update employees set salary = salary+ 5000 where department = "It";

update employees set city = "Chennai" where department ="sales" ;

delete from employees where emp_id = 14 ;

delete from employees where salary < 30000 ;

select * from employees;

select emp_name , salary from employees;

select emp_name , department , city from employees;

select distinct department from employees;

select * from employees limit  5;

select emp_name as employee_name from employees;

select * from employees where salary > 40000;
select * from employees where age < 25;
select * from employees where department = 'IT';
select * from employees where salary between 30000 and 50000;
select * from employees where department = 'IT' or department = 'HR';
select * from employees where salary > 30000 and age < 28;
select * from employees where department <> 'IT';
select * from employees where emp_name like 'A%';
select * from employees where emp_name like '%a';
select * from employees where joining_date > '2023-01-01';


select count(*) as total_employees from employees;
select sum(salary) as total_salary from employees;
select avg(salary) as average_salary from employees;
select max(salary) as highest_salary from employees;
select min(salary) as lowest_salary from employees;
select count(*) as chennai_employee_count from employees where city = 'Chennai';


select department, count(*) as employee_count from employees group by department;
select department, avg(salary) as average_salary from employees group by department;
select department, sum(salary) as total_salary from employees group by department;
select department, max(salary) as highest_salary from employees group by department;
select city, count(*) as employee_count from employees group by city;


select department, count(*) as employee_count from employees group by department having count(*) > 2;
select department, avg(salary) as average_salary from employees group by department having avg(salary) > 40000;
select department, sum(salary) as total_salary from employees group by department having sum(salary) > 80000;


select * from employees order by salary asc;
select * from employees order by salary desc;
select * from employees order by emp_name asc;
select * from employees order by department asc, salary desc;


select * from employees where salary > 30000 order by salary desc;

select department, count(*) as employee_count from employees group by department having count(*) > 2;

select department, avg(salary) as average_salary from employees where salary > 30000 group by department having avg(salary) > 40000;

select city, sum(salary) as total_salary from employees group by city having sum(salary) > 80000 order by total_salary desc;

select department, count(*) as employee_count, avg(salary) as average_salary, sum(salary) as total_salary from employees where age > 23 group by department having avg(salary) > 35000 order by average_salary desc;
