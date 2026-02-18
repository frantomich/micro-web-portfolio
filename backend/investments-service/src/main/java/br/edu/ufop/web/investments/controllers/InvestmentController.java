package br.edu.ufop.web.investments.controllers;

import br.edu.ufop.web.investments.dtos.InvestmentDTO;
import br.edu.ufop.web.investments.dtos.SummaryDTO;
import br.edu.ufop.web.investments.entities.InvestmentEntity;
import br.edu.ufop.web.investments.enums.InvestmentTypeEnum;
import br.edu.ufop.web.investments.services.InvestmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/investments")
@RequiredArgsConstructor
public class InvestmentController {

    private final InvestmentService investmentService;

    @PostMapping
    public ResponseEntity<InvestmentDTO> create(@RequestBody InvestmentDTO investmentDTO) {
       return ResponseEntity.ok(investmentService.create(investmentDTO));
    }

    @GetMapping
    public ResponseEntity<List<InvestmentDTO>> getAll() {
        List<InvestmentDTO> responseList = investmentService.getAll();
        if (responseList.isEmpty()) return ResponseEntity.noContent().build();
        return ResponseEntity.ok(responseList);
    }

    @GetMapping("/{id}")
    public ResponseEntity<InvestmentDTO> getById(@PathVariable UUID id) {
        Optional<InvestmentDTO> responseOptional = investmentService.getById(id);
        if (responseOptional.isEmpty()) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(responseOptional.get());
    }

    @GetMapping(params = "symbol")
    public ResponseEntity<InvestmentDTO> getBySymbol(@RequestParam String symbol) {
        Optional<InvestmentDTO> responseOptional = investmentService.getBySymbol(symbol.toUpperCase());
        if (responseOptional.isEmpty()) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(responseOptional.get());
    }

    @GetMapping(params = "type")
    public ResponseEntity<List<InvestmentDTO>> getAllByType(@RequestParam String type) {
        try {
            List<InvestmentDTO> responseList = investmentService.getAllByType(InvestmentTypeEnum.valueOf(type.toUpperCase()));
            if (responseList.isEmpty()) return ResponseEntity.notFound().build();
            return ResponseEntity.ok(responseList);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/by_quantity/less_than/{limit}")
    public ResponseEntity<List<InvestmentDTO>> getAllByQuantityLessThan(@PathVariable Long limit) {
        List<InvestmentDTO> responseList = investmentService.getAllByQuantityLessThan(limit);
        if (responseList.isEmpty()) return ResponseEntity.noContent().build();
        return ResponseEntity.ok(responseList);
    }

    @GetMapping("/by_quantity/greater_than/{limit}")
    public ResponseEntity<List<InvestmentDTO>> getAllByQuantityGreaterThan(@PathVariable Long limit) {
        List<InvestmentDTO> responseList = investmentService.getAllByQuantityGreaterThan(limit);
        if (responseList.isEmpty()) return ResponseEntity.noContent().build();
        return ResponseEntity.ok(responseList);
    }

    @GetMapping("/by_purchase_price/less_than/{limit}")
    public ResponseEntity<List<InvestmentDTO>> getAllByPurchasePriceLessThan(@PathVariable BigDecimal limit) {
        List<InvestmentDTO> responseList = investmentService.getAllByPurchasePriceLessThan(limit);
        if (responseList.isEmpty()) return ResponseEntity.noContent().build();
        return ResponseEntity.ok(responseList);
    }

    @GetMapping("/by_purchase_price/greater_than/{limit}")
    public ResponseEntity<List<InvestmentDTO>> getAllByPurchasePriceGreaterThan(@PathVariable BigDecimal limit) {
        List<InvestmentDTO> responseList = investmentService.getAllByPurchasePriceGreaterThan(limit);
        if (responseList.isEmpty()) return ResponseEntity.noContent().build();
        return ResponseEntity.ok(responseList);
    }

    @PutMapping
    public ResponseEntity<InvestmentDTO>  update(@RequestBody InvestmentDTO investmentDTO) {
        Optional<InvestmentDTO> responseOptional = investmentService.update(investmentDTO);
        if (responseOptional.isEmpty()) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(responseOptional.get());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        investmentService.delete(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/types")
    public ResponseEntity<InvestmentTypeEnum[]> getTypes() {
        return ResponseEntity.ok(InvestmentTypeEnum.values());
    }

    @GetMapping("/summary")
    public ResponseEntity<SummaryDTO> getSummary() {
        return ResponseEntity.ok(investmentService.getSummary());
    }

}
