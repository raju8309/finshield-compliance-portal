package com.finshield.backend.controller;

import com.finshield.backend.model.Disclosure;
import com.finshield.backend.repository.DisclosureRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/disclosures")
@CrossOrigin(origins = "http://localhost:4200") 
public class DisclosureController {
    @Autowired
    private DisclosureRepository repository;

    @GetMapping
    public List<Disclosure> getAllDisclosures() {
        return repository.findAll();
    }

    @PostMapping
    public Disclosure createDisclosure(@RequestBody Disclosure disclosure) {
        disclosure.setStatus("PENDING"); 
        return repository.save(disclosure);
    }
}
