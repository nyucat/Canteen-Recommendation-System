package com.canteen.mapper;

import com.canteen.entity.Dish;
import java.util.List;

public interface DishMapper {
    List<Dish> findAll();
}
