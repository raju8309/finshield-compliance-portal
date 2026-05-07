package com.finshield.backend.repository;

import com.finshield.backend.model.Disclosure;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DisclosureRepository extends JpaRepository<Disclosure, Long> {
}
