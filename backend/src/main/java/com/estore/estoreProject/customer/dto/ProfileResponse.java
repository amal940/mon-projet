package com.estore.estoreProject.customer.dto;

public class ProfileResponse {

    private Long id;
    private Long userId;
    private String phone;
    private String address;
    private String city;
    private String country;

    public ProfileResponse() {
    }

    public ProfileResponse(Long id, Long userId, String phone, String address, String city, String country) {
        this.id = id;
        this.userId = userId;
        this.phone = phone;
        this.address = address;
        this.city = city;
        this.country = country;
    }

    public Long getId() {
        return id;
    }

    public Long getUserId() {
        return userId;
    }

    public String getPhone() {
        return phone;
    }

    public String getAddress() {
        return address;
    }

    public String getCity() {
        return city;
    }

    public String getCountry() {
        return country;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public void setCountry(String country) {
        this.country = country;
    }
}
