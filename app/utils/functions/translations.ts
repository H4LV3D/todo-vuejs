// Translation mapping for common French todo titles from JSONPlaceholder API
const todoTranslations: Record<string, string> = {
  // Common JSONPlaceholder todos
  "delectus aut autem": "select or however",
  "quis ut nam facilis et officia qui": "who as name easy and office who",
  "fugiat veniam minus": "fled veniam minus",
  "et porro tempora": "and porro time",
  "laboriosam mollitia et enim quasi adipisci quia provident illum":
    "laborious softness and enim quasi adipisci because provident illum",
  "qui ullam ratione voluptatem ullam corporis":
    "who ullam reason pleasure ullam corporis",
  "illo expedita consequatur quia in": "that expedited consequence because in",
  "quo adipisci enim quam ut ab": "where adipisci enim how much from",
  "molestiae perspiciatis ipsa": "troubles perspectives ipsa",
  "illo est ratione doloremque quia maiores aut":
    "that is reason pain because greater or",
  "vero rerum temporibus dolor": "true things times pain",
  "ipsa repellendus fugit nisi": "ipsa repelling fled nisi",
  "et doloremque nulla": "and pain nothing",
  "repellendus sunt dolores architecto voluptatum":
    "repelling are pains architect pleasure",
  "ab voluptatum amet voluptas": "from pleasure them pleasures",
  "accusamus eos facilis sint et aut voluptatem":
    "we accuse them easy holy and or pleasure",
  "quo laboriosam deleniti aut qui": "where laborious deleted or who",
  "dolorum est consequatur ea mollitia in culpa":
    "pain is consequence and softness in fault",
  "molestiae ipsa aut voluptatibus pariatur dolor nihil":
    "troubles ipsa or pleasures equal pain nothing",
  "ullam nobis libero sapiente ad optio sint":
    "ullam us free wise to option holy",
};

// Generate more realistic English todo titles
const englishTodoTitles = [
  "Complete project documentation",
  "Review code changes",
  "Update user interface design",
  "Fix login authentication bug",
  "Implement search functionality",
  "Write unit tests for API",
  "Optimize database queries",
  "Deploy to production server",
  "Update dependencies to latest versions",
  "Create user onboarding flow",
  "Design mobile responsive layout",
  "Set up continuous integration",
  "Refactor legacy code components",
  "Add error handling middleware",
  "Configure monitoring and alerts",
  "Update API documentation",
  "Implement user permissions system",
  "Optimize image loading performance",
  "Create backup and recovery plan",
  "Add internationalization support",
  "Set up automated testing pipeline",
  "Implement caching strategy",
  "Update security configurations",
  "Create admin dashboard",
  "Add email notification system",
  "Optimize SEO meta tags",
  "Implement dark mode theme",
  "Add data export functionality",
  "Create user feedback system",
  "Set up error tracking service",
  "Implement real-time notifications",
  "Add social media integration",
  "Create API rate limiting",
  "Implement file upload feature",
  "Add search filters and sorting",
  "Create user profile management",
  "Set up automated backups",
  "Implement two-factor authentication",
  "Add analytics and reporting",
  "Create help documentation",
  "Implement chat support system",
  "Add payment processing integration",
  "Create inventory management system",
  "Implement workflow automation",
  "Add calendar integration",
  "Create notification preferences",
  "Implement data validation rules",
  "Add audit logging system",
  "Create custom dashboard widgets",
  "Implement advanced search features",
];

export function translateTodoTitle(
  originalTitle: string,
  todoId: number
): string {
  // First check if we have a direct translation
  if (todoTranslations[originalTitle]) {
    return todoTranslations[originalTitle];
  }

  // If no direct translation, use a realistic English title based on the todo ID
  // This ensures consistency - same ID always gets same title
  // const titleIndex = (todoId - 1) % englishTodoTitles.length;
  // return englishTodoTitles[titleIndex];

  return originalTitle;
}

// export function generateRealisticTodoTitle(): string {
//   // For new todos, pick a random realistic title
//   const randomIndex = Math.floor(Math.random() * englishTodoTitles.length);
//   return englishTodoTitles[randomIndex];
// }
