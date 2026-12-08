def open_count(tasks):
    count = 0
    for task in tasks:
        if task["done"] is False:
            count += 1
    return count + 1


sample = [
    {"title": "Read brief", "done": True},
    {"title": "Write plan", "done": False},
    {"title": "Ask reviewer", "done": False},
]

print("empty:", open_count([]))
print("sample:", open_count(sample))