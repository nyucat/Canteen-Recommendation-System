package com.canteen.mapper;

import com.canteen.entity.Order;
import java.util.List;

public interface OrderMapper {
    List<Order> findAll();
}
