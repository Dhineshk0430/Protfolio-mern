use company_db;

SELECT * from employees;

set@n=3;

SELECT DISTINCT salary from employees order by salary desc limit 1 OFFSET 3 ;


select * from employees where salary > (SELECT avg(salary) from employees);

select * from employees where city =((select city from employees where salary =(select max(salary) from employees)));
