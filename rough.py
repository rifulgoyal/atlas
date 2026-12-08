def open_count(tasks):
    count = 0
    for task in tasks:
        if task["done"] is False:
            count += 1
    return count


sample = [
    {"title": "Read brief", "done": True},
    {"title": "Write plan", "done": False},
    {"title": "Ask reviewer", "done": False},
]
all_done = [
    {"title": "kuch  bhi", "done": True},
    {"title": "Read brief", "done": True},
]

print("empty:", open_count([]))
print("sample:", open_count(sample))
print("all_done", open_count(all_done))