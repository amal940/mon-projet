package com.estore.estoreProject.exception;

public class StockInsufficientException extends RuntimeException {

    public StockInsufficientException(String message) {
        super(message);
    }
}
