package com.canteen.service;

import com.canteen.entity.Dish;
import com.canteen.mapper.DishMapper;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class DishService {
    private final DishMapper dishMapper;

    public DishService(DishMapper dishMapper) {
        this.dishMapper = dishMapper;
    }

    public List<Dish> findAll() {
        return dishMapper.findAll();
    }
}
