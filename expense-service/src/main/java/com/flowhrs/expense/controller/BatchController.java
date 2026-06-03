package com.flowhrs.expense.controller;

import org.springframework.batch.core.Job;
import org.springframework.batch.core.JobParameters;
import org.springframework.batch.core.JobParametersBuilder;
import org.springframework.batch.core.launch.JobLauncher;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/batch")
public class BatchController {

    private final JobLauncher jobLauncher;
    private final Job monthlyExpenseExportJob;

    public BatchController(JobLauncher jobLauncher,
                           @Qualifier("monthlyExpenseExportJob") Job monthlyExpenseExportJob) {
        this.jobLauncher = jobLauncher;
        this.monthlyExpenseExportJob = monthlyExpenseExportJob;
    }

    @PostMapping("/export")
    public ResponseEntity<String> export(@RequestParam int month,
                                         @RequestParam int year) {
        try {
            JobParameters params = new JobParametersBuilder()
                    .addLong("month", (long) month)
                    .addLong("year", (long) year)
                    .addLong("runAt", System.currentTimeMillis())
                    .toJobParameters();
            jobLauncher.run(monthlyExpenseExportJob, params);
            return ResponseEntity.accepted()
                    .body("Export job launched for month=" + month + " year=" + year);
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body("Failed to launch export job: " + e.getMessage());
        }
    }
}
