export const seedUsers = [
    {
        name: 'Ava Thompson',
        email: 'ava.thompson@merington.edu',
        grade: '10',
        team: 'Blue Sharks',
        fitnessLevel: 'intermediate',
        dailyGoal: 45,
        isActive: true,
    },
    {
        name: 'Leo Martinez',
        email: 'leo.martinez@merington.edu',
        grade: '11',
        team: 'Green Falcons',
        fitnessLevel: 'advanced',
        dailyGoal: 60,
        isActive: true,
    },
    {
        name: 'Mia Nguyen',
        email: 'mia.nguyen@merington.edu',
        grade: '9',
        team: 'Blue Sharks',
        fitnessLevel: 'beginner',
        dailyGoal: 30,
        isActive: true,
    },
];
export const seedTeams = [
    {
        name: 'Blue Sharks',
        coach: 'Coach Gomez',
        points: 1420,
        members: ['ava.thompson@merington.edu', 'mia.nguyen@merington.edu'],
    },
    {
        name: 'Green Falcons',
        coach: 'Coach Patel',
        points: 1585,
        members: ['leo.martinez@merington.edu'],
    },
];
export const seedActivities = [
    {
        studentName: 'Ava Thompson',
        activityType: 'Running',
        durationMinutes: 35,
        points: 120,
        date: new Date('2026-08-10T18:00:00Z'),
    },
    {
        studentName: 'Leo Martinez',
        activityType: 'Strength Training',
        durationMinutes: 42,
        points: 140,
        date: new Date('2026-08-11T17:30:00Z'),
    },
    {
        studentName: 'Mia Nguyen',
        activityType: 'Walking',
        durationMinutes: 25,
        points: 90,
        date: new Date('2026-08-09T16:45:00Z'),
    },
];
export const seedWorkouts = [
    {
        name: 'Morning Sprint Circuit',
        description: 'A 30-minute interval workout for speed and stamina.',
        duration: 30,
        level: 'Intermediate',
    },
    {
        name: 'Core Power Burn',
        description: 'A focused core and balance session for everyday strength.',
        duration: 20,
        level: 'Beginner',
    },
    {
        name: 'Team Challenge Endurance',
        description: 'A group fitness set designed for friendly competition.',
        duration: 40,
        level: 'Advanced',
    },
];
