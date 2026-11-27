package com.payment_service.dto;

/**
 * Data-transfer object that carries OrderEvent data between application layers.
 */
public class OrderEvent {

    private Long orderId;
    private String email;
    private String mobile;
    private String status;

    // Returns the current value needed by the caller.
    public Long getOrderId() {
        return orderId;
    }

    // Updates the value carried by this object.
    public void setOrderId(Long orderId) {
        this.orderId = orderId;
    }

    // Returns the current value needed by the caller.
    public String getEmail() {
        return email;
    }

    // Updates the value carried by this object.
    public void setEmail(String email) {
        this.email = email;
    }

    // Returns the current value needed by the caller.
    public String getMobile() {
        return mobile;
    }

    // Updates the value carried by this object.
    public void setMobile(String mobile) {
        this.mobile = mobile;
    }

    // Returns the current value needed by the caller.
    public String getStatus() {
        return status;
    }

    // Updates the value carried by this object.
    public void setStatus(String status) {
        this.status = status;
    }
}
