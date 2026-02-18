package br.edu.ufop.web.investments.dtos;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

public record InvestmentDTO(
        UUID id,
        String type,
        String symbol,
        Long quantity,
        BigDecimal purchasePrice,
        LocalDate purchaseDate
) { }
