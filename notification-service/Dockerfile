FROM gradle:8.8-jdk21-alpine AS builder
WORKDIR /workspace
COPY settings.gradle build.gradle ./
COPY notification-service/build.gradle notification-service/
COPY notification-service/src notification-service/src
RUN gradle :notification-service:bootJar --no-daemon -x test

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=builder /workspace/notification-service/build/libs/*.jar app.jar
EXPOSE 8084
ENTRYPOINT ["java", "-jar", "app.jar"]
