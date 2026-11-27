package com.product_service.dto;

/**
 * Data-transfer object that carries ApiResponse data between application layers.
 */
public class ApiResponse<T> {
    private String message;
    private int status;
    private T data;

    // Returns the current value needed by the caller.
    public String getMessage() {
        return message;
    }

    // Updates the value carried by this object.
    public void setMessage(String message) {
        this.message = message;
    }

    // Returns the current value needed by the caller.
    public T getData() {
        return data;
    }

    // Updates the value carried by this object.
    public void setData(T data) {
        this.data = data;
    }

    // Returns the current value needed by the caller.
    public int getStatus() {
        return status;
    }

    // Updates the value carried by this object.
    public void setStatus(int status) {
        this.status = status;
    }
}
