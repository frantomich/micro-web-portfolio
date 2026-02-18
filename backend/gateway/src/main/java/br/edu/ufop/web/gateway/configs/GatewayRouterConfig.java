package br.edu.ufop.web.gateway.configs;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class GatewayRouterConfig {
    @Bean
    public RouteLocator gatewayRouter(RouteLocatorBuilder builder) {
        return builder.routes()
                .route("investments", pred -> pred.path("/investments/**").uri("lb://investments-service"))
                .route("frontend", pred -> pred.path("/**").uri("http://localhost:5173"))
                .build();
    }
}
