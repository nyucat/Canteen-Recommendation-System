package com.canteen.mapper;

import com.canteen.entity.Feedback;
import java.util.List;

public interface FeedbackMapper {
    List<Feedback> findAll();
}
