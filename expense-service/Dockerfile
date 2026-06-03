FROM gradle:8.8-jdk21-alpine AS builder
WORKDIR /workspace
COPY settings.gradle build.gradle ./
COPY expense-service/build.gradle expense-service/
COPY expense-service/src expense-service/src
RUN gradle :expense-service:bootJar --no-daemon -x test

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=builder /workspace/expense-service/build/libs/*.jar app.jar
EXPOSE 8083
ENTRYPOINT ["java", "-jar", "app.jar"]
