FROM gradle:8.8-jdk21-alpine AS builder
WORKDIR /workspace
COPY settings.gradle build.gradle ./
COPY service-registry/build.gradle service-registry/
COPY service-registry/src service-registry/src
RUN gradle :service-registry:bootJar --no-daemon -x test

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=builder /workspace/service-registry/build/libs/*.jar app.jar
EXPOSE 8761
ENTRYPOINT ["java", "-jar", "app.jar"]
