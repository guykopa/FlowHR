FROM gradle:8.8-jdk21-alpine AS builder
WORKDIR /workspace
COPY settings.gradle build.gradle ./
COPY leave-service/build.gradle leave-service/
COPY leave-service/src leave-service/src
RUN gradle :leave-service:bootJar --no-daemon -x test

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=builder /workspace/leave-service/build/libs/*.jar app.jar
EXPOSE 8082
ENTRYPOINT ["java", "-jar", "app.jar"]
