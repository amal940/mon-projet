package com.estore.estoreProject.review.service;

import com.estore.estoreProject.review.entity.Review;
import com.estore.estoreProject.review.repository.ReviewRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;

    public ReviewService(ReviewRepository reviewRepository) {
        this.reviewRepository = reviewRepository;
    }

    public List<Review> getByProductId(Long productId) {
        return reviewRepository.findByProductId(productId);
    }

    public Review save(Review review) {
        return reviewRepository.save(review);
    }
}
