import app.services.history_service as history
from app.models.translation import Translation

class FakeDB:
    def __init__(self):
        self.data = {}
        self.counter = 1

    def add(self, obj):
        obj.id = self.counter
        self.data[self.counter] = obj
        self.counter += 1

    def commit(self): pass
    def refresh(self, obj): pass

    def query(self, model):
        class Query:
            def __init__(self, data): self.data = data
            def filter(self, cond): return [self.data.get(cond.right.value)]
            def all(self): return list(self.data.values())
        return Query(self.data)

def test_save_translation():
    db = FakeDB()
    item = history.save_translation(db, "Hi", "EN", "PL", "Cześć")
    assert item.id == 1
