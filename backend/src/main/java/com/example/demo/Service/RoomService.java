
package com.example.demo.Service;

import java.util.List;
import org.springframework.stereotype.Service;
import com.example.demo.Modal.Room;
import com.example.demo.Repository.RoomRepository;

@Service
public class RoomService {

    private final RoomRepository repository;

    public RoomService(RoomRepository repository) {
        this.repository = repository;
    }

    public List<Room> getAllRooms() {
        return repository.findAll();
    }

    public Room getRoomById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public Room addRoom(Room room) {
        room.setId(null);
        return repository.save(room);
    }

    public Room updateRoom(Long id, Room room) {
        Room existing = repository.findById(id).orElse(null);

        if (existing == null) {
            return null;
        }

        existing.setRoomNo(room.getRoomNo());
        existing.setBlock(room.getBlock());
        existing.setCapacity(room.getCapacity());
        existing.setRoomtype(room.getRoomtype());

        return repository.save(existing);
    }

    public boolean deleteRoom(Long id) {
        if (!repository.existsById(id)) {
            return false;
        }

        repository.deleteById(id);
        return true;
    }
}