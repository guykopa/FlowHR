package com.flowhrs.expense.batch;

import com.flowhrs.expense.domain.ExpenseReport;
import com.flowhrs.expense.domain.ExpenseStatus;
import com.flowhrs.expense.dto.AccountingEntry;
import com.flowhrs.expense.repository.ExpenseReportRepository;
import jakarta.persistence.EntityManagerFactory;
import org.springframework.batch.core.Job;
import org.springframework.batch.core.Step;
import org.springframework.batch.core.configuration.annotation.StepScope;
import org.springframework.batch.core.job.builder.JobBuilder;
import org.springframework.batch.core.repository.JobRepository;
import org.springframework.batch.core.step.builder.StepBuilder;
import org.springframework.batch.item.ItemProcessor;
import org.springframework.batch.item.ItemReader;
import org.springframework.batch.item.ItemWriter;
import org.springframework.batch.item.database.JpaPagingItemReader;
import org.springframework.batch.item.database.builder.JpaPagingItemReaderBuilder;
import org.springframework.batch.item.file.FlatFileItemWriter;
import org.springframework.batch.item.file.builder.FlatFileItemWriterBuilder;
import org.springframework.batch.item.file.transform.BeanWrapperFieldExtractor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.FileSystemResource;
import org.springframework.transaction.PlatformTransactionManager;

import java.util.Map;

@Configuration
public class MonthlyExpenseExportJobConfig {

    private final JobRepository jobRepository;
    private final PlatformTransactionManager transactionManager;
    private final EntityManagerFactory entityManagerFactory;

    public MonthlyExpenseExportJobConfig(JobRepository jobRepository,
                                          PlatformTransactionManager transactionManager,
                                          EntityManagerFactory entityManagerFactory) {
        this.jobRepository = jobRepository;
        this.transactionManager = transactionManager;
        this.entityManagerFactory = entityManagerFactory;
    }

    @Bean
    public Job monthlyExpenseExportJob(Step exportStep) {
        return new JobBuilder("monthlyExpenseExportJob", jobRepository)
                .start(exportStep)
                .build();
    }

    @Bean
    public Step exportStep(ItemReader<ExpenseReport> expenseReportReader,
                           ItemProcessor<ExpenseReport, AccountingEntry> expenseReportProcessor,
                           ItemWriter<AccountingEntry> accountingEntryWriter) {
        return new StepBuilder("exportStep", jobRepository)
                .<ExpenseReport, AccountingEntry>chunk(50, transactionManager)
                .reader(expenseReportReader)
                .processor(expenseReportProcessor)
                .writer(accountingEntryWriter)
                .build();
    }

    @Bean
    @StepScope
    public ItemReader<ExpenseReport> expenseReportReader(
            @Value("#{jobParameters['month']}") Long month,
            @Value("#{jobParameters['year']}") Long year) {
        JpaPagingItemReader<ExpenseReport> reader = new JpaPagingItemReaderBuilder<ExpenseReport>()
                .name("expenseReportReader")
                .entityManagerFactory(entityManagerFactory)
                .queryString("SELECT r FROM ExpenseReport r WHERE r.status = :status AND r.month = :month AND r.year = :year")
                .parameterValues(Map.of(
                        "status", ExpenseStatus.APPROVED,
                        "month", month != null ? month.intValue() : 0,
                        "year", year != null ? year.intValue() : 0
                ))
                .pageSize(50)
                .build();
        return reader;
    }

    @Bean
    public ItemProcessor<ExpenseReport, AccountingEntry> expenseReportProcessor() {
        return report -> new AccountingEntry(
                report.getId(),
                report.getEmployeeId(),
                report.getTitle(),
                report.getTotalAmount(),
                report.getMonth(),
                report.getYear()
        );
    }

    @Bean
    @StepScope
    public ItemWriter<AccountingEntry> accountingEntryWriter(
            @Value("#{jobParameters['month']}") Long month,
            @Value("#{jobParameters['year']}") Long year) {
        BeanWrapperFieldExtractor<AccountingEntry> extractor = new BeanWrapperFieldExtractor<>();
        extractor.setNames(new String[]{"reportId", "employeeId", "title", "totalAmount", "month", "year"});

        String filePath = String.format("/tmp/expense-export-%d-%02d.csv",
                year != null ? year : 0,
                month != null ? month : 0);

        return new FlatFileItemWriterBuilder<AccountingEntry>()
                .name("accountingEntryWriter")
                .resource(new FileSystemResource(filePath))
                .delimited()
                .delimiter(",")
                .fieldExtractor(extractor)
                .headerCallback(writer -> writer.write("reportId,employeeId,title,totalAmount,month,year"))
                .build();
    }
}
