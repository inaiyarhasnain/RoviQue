package com.kafka_order_service.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter@Setter
@AllArgsConstructor@NoArgsConstructor
public class OrderEvent {
    private long orderId;
    private String email;
    private String mobile;
    private String status;
}
