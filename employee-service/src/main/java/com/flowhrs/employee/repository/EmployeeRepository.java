package com.flowhrs.employee.repository;

import com.flowhrs.employee.domain.Employee;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.UUID;

public interface EmployeeRepository extends JpaRepository<Employee, UUID> {

    Page<Employee> findByActiveTrue(Pageable pageable);

    Optional<Employee> findByIdAndActiveTrue(UUID id);

    boolean existsByEmail(String email);
}
