package br.edu.ufop.web.investments.services;

import br.edu.ufop.web.investments.converters.InvestmentConverter;
import br.edu.ufop.web.investments.domains.InvestmentDomain;
import br.edu.ufop.web.investments.domains.usecases.InvestmentUseCase;
import br.edu.ufop.web.investments.dtos.InvestmentDTO;
import br.edu.ufop.web.investments.dtos.SummaryDTO;
import br.edu.ufop.web.investments.entities.InvestmentEntity;
import br.edu.ufop.web.investments.enums.InvestmentTypeEnum;
import br.edu.ufop.web.investments.repositories.InvestmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class InvestmentService {

    private final InvestmentRepository investmentRepository;
    private final InvestmentUseCase investmentUseCase;

    public InvestmentDTO create(InvestmentDTO investmentDTO) {
        InvestmentDomain investmentDomain = InvestmentConverter.toInvestmentDomain(investmentDTO);
        investmentUseCase.setInvestmentDomain(investmentDomain);
        investmentUseCase.validate();
        return InvestmentConverter.toInvestmentDTO(investmentRepository.save(InvestmentConverter.toInvestmentEntity(investmentDomain)));
    }

    public List<InvestmentDTO> getAll() {
        List<InvestmentEntity> investmentEntityList = investmentRepository.findAll();
        return investmentEntityList.stream().map(InvestmentConverter::toInvestmentDTO).toList();
    }

    public Optional<InvestmentDTO> getById(UUID id) {
        Optional<InvestmentEntity> investmentEntityOptional = investmentRepository.findById(id);
        return investmentEntityOptional.map(InvestmentConverter::toInvestmentDTO);
    }

    public Optional<InvestmentDTO> getBySymbol(String symbol) {
        Optional<InvestmentEntity> investmentEntityOptional = investmentRepository.findBySymbol(symbol);
        return investmentEntityOptional.map(InvestmentConverter::toInvestmentDTO);
    }

    public List<InvestmentDTO> getAllByType(InvestmentTypeEnum type) {
        List<InvestmentEntity> investmentEntityList = investmentRepository.findAllByType(type);
        return investmentEntityList.stream().map(InvestmentConverter::toInvestmentDTO).toList();
    }

    public List<InvestmentDTO> getAllByQuantityLessThan(Long limit) {
        List<InvestmentEntity> investmentEntityList = investmentRepository.findAllByQuantityBefore(limit);
        return investmentEntityList.stream().map(InvestmentConverter::toInvestmentDTO).toList();
    }

    public List<InvestmentDTO> getAllByQuantityGreaterThan(Long limit) {
        List<InvestmentEntity> investmentEntityList = investmentRepository.findAllByQuantityAfter(limit);
        return investmentEntityList.stream().map(InvestmentConverter::toInvestmentDTO).toList();
    }

    public List<InvestmentDTO> getAllByPurchasePriceLessThan(BigDecimal limit) {
        List<InvestmentEntity> investmentEntityList = investmentRepository.findAllByPurchasePriceBefore(limit);
        return investmentEntityList.stream().map(InvestmentConverter::toInvestmentDTO).toList();
    }

    public List<InvestmentDTO> getAllByPurchasePriceGreaterThan(BigDecimal limit) {
        List<InvestmentEntity> investmentEntityList = investmentRepository.findAllByPurchasePriceAfter(limit);
        return investmentEntityList.stream().map(InvestmentConverter::toInvestmentDTO).toList();
    }

    public Optional<InvestmentDTO> update(InvestmentDTO investmentDTO) {

        if (investmentDTO.id() == null) throw new RuntimeException("ID is null!");

        Optional<InvestmentEntity> investmentEntityOptional = investmentRepository.findById(investmentDTO.id());
        if (investmentEntityOptional.isEmpty()) return Optional.empty();

        InvestmentDomain investmentDomain = InvestmentConverter.toInvestmentDomain(investmentEntityOptional.get());

        if (investmentDTO.type() != null) investmentDomain.setType(investmentDTO.type());
        if (investmentDTO.symbol() != null) investmentDomain.setSymbol(investmentDTO.symbol());
        if (investmentDTO.quantity() != null) investmentDomain.setQuantity(investmentDTO.quantity());
        if (investmentDTO.purchasePrice() != null) investmentDomain.setPurchasePrice(investmentDTO.purchasePrice());
        if (investmentDTO.purchaseDate() != null) investmentDomain.setPurchaseDate(investmentDTO.purchaseDate());

        investmentUseCase.setInvestmentDomain(investmentDomain);
        investmentUseCase.validate();

        return Optional.of(InvestmentConverter.toInvestmentDTO(investmentRepository.save(InvestmentConverter.toInvestmentEntity(investmentDomain))));
    }

    public void delete(UUID id) {
        Optional<InvestmentEntity> investmentEntityOptional = investmentRepository.findById(id);
        if (investmentEntityOptional.isEmpty()) throw new RuntimeException("Investment not found!");
        investmentRepository.delete(investmentEntityOptional.get());
    }

    public SummaryDTO getSummary() {
        List<InvestmentEntity> investmentEntityList = investmentRepository.findAll();
        if (investmentEntityList.isEmpty()) return new SummaryDTO(BigDecimal.ZERO, Map.of(), 0l);

        //Realiza o cálculo do valor total investido:
        BigDecimal totalInvested = investmentEntityList.stream()
                .map(InvestmentEntity::getPurchasePrice)
                .filter(Objects::nonNull)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_UP);

        //Realiza a separação por tipos e o cálculo do total investido em cada:
        Map<String, BigDecimal> totalByType = investmentEntityList.stream()
                .filter(Objects::nonNull)
                .collect(Collectors.groupingBy(investment -> investment.getType().name(),
                        Collectors.reducing(BigDecimal.ZERO, InvestmentEntity::getPurchasePrice, BigDecimal::add)));
        totalByType.replaceAll((k, v) -> v.setScale(2, RoundingMode.HALF_UP));

        //Realiza a contagem dos investimentos feitos:
        Long assetCount = investmentEntityList.stream()
                .mapToLong(investment -> (investment.getQuantity() != null)? investment.getQuantity() : 0)
                .sum();

        return new SummaryDTO(totalInvested, totalByType, assetCount);
    }
}
