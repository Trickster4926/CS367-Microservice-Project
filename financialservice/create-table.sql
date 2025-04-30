CREATE TABLE Finance (
    department_id SERIAL PRIMARY KEY,
    department_name VARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE DepartmentFinance(
    department_id INT ,
    part_id INT,
    all_remaining_balance INT NOT NULL DEFAULT 0,
    maximum_per_paid INT NOT NULL DEFAULT 0,
    primary key (department_id,part_id),
    FOREIGN KEY (department_id) REFERENCES Finance(department_id)
);

create table FinanceRequest(
	request_id SERIAL primary key,
	department_id INT,
	time_request TIMESTAMP,
	foreign key (department_id) references Finance(department_id)
);
