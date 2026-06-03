FROM gradle:8.8-jdk21-alpine AS builder
WORKDIR /workspace
COPY settings.gradle build.gradle ./
COPY api-gateway/build.gradle api-gateway/
COPY api-gateway/src api-gateway/src
RUN gradle :api-gateway:bootJar --no-daemon -x test

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=builder /workspace/api-gateway/build/libs/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
