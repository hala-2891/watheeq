from collections import deque

# الحالة الأولية
initial_state = ('F', 'W', 'D', 'C')  # F = مزارع, W = ذئب, D = بطة, C = ذرة (S/N)
goal_state = ('N', 'N', 'N', 'N')  # الكل في الشمال


# وظيفة للتحقق من صلاحية الحالة
def is_valid(state):
    farmer, wolf, duck, corn = state
    return not ((wolf == duck == 'S') or (duck == corn == 'S'))


# وظيفة لتوليد الحالات التالية الممكنة
def get_next_states(state):
    farmer, wolf, duck, corn = state
    states = []
    items = [wolf, duck, corn]

    # التحركات الممكنة: المزارع بمفرده أو مع شيء واحد
    for item in ['F'] + items:
        if farmer == 'S':
            new_state = (item, *[x if x != item else 'N' for x in items])
        else:
            new_state = (item, *[x if x != item else 'S' for x in items])

        if is_valid(new_state):
            states.append(new_state)

    return states


# البحث عن الحل باستخدام BFS
def bfs():
    queue = deque([(initial_state, [])])
    visited = set()

    while queue:
        current_state, path = queue.popleft()

        if current_state == goal_state:
            return path + [current_state]

        visited.add(current_state)

        for next_state in get_next_states(current_state):
            if next_state not in visited:
                queue.append((next_state, path + [current_state]))

    return None  # لم يتم العثور على حل


# تنفيذ البحث
solution = bfs()

# طباعة خطوات الحل
if solution:
    for step in solution:
        print(step)
else:
    print("لم يتم العثور على حل.")