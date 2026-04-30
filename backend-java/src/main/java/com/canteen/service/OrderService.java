package com.canteen.service;

import com.canteen.entity.Order;
import com.canteen.mapper.OrderMapper;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class OrderService {
    private final OrderMapper orderMapper;

    public OrderService(OrderMapper orderMapper) {
        this.orderMapper = orderMapper;
    }

    public List<Order> findAll() {
        return orderMapper.findAll();
    }
}
