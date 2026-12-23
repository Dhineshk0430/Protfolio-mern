USE SQL_PRACTICE ;
select * from employees;
select * from employees where department = "IT" AND SALARY > 30000;
SELECT * from employees where age between 18 and 25 and city in ('chennai', 'madurai' );
select department, count(*) as "Total Employees" from employees group by department;
select category, sum(stock), avg(price) from products group by category;
select department, avg(salary) as "average salary" from employees where salary > 25000 group by department having avg(salary)>40000;