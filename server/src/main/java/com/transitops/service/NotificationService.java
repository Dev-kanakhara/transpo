package com.transitops.service;

import com.transitops.entity.Notification;
import com.transitops.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository repo;

    public List<Notification> findAll() { return repo.findAll(); }

    public Notification markRead(String id) {
        Notification n = repo.findById(id).orElseThrow(() -> new RuntimeException("Notification not found: " + id));
        n.setIsRead(true);
        return repo.save(n);
    }

    public void markAllRead() {
        List<Notification> all = repo.findAll();
        all.forEach(n -> n.setIsRead(true));
        repo.saveAll(all);
    }

    public void clear() { repo.deleteAll(); }
}
