from typing import Dict, List, Optional
from datetime import datetime, timedelta
import uuid
import json
from models.schemas import *

class StorageService:
    """In-memory storage service for crypto forecast data"""
    
    def __init__(self):
        self.predictions: Dict[str, PredictionResponse] = {}
        self.accuracy_records: Dict[str, AccuracyRecordResponse] = {}
        self.monthly_reports: Dict[str, MonthlyReportResponse] = {}
        self.activity_logs: List[ActivityLogResponse] = []
        
    async def create_prediction(self, prediction_data: PredictionCreate) -> PredictionResponse:
        """Create a new prediction record"""
        prediction_id = str(uuid.uuid4())
        prediction = PredictionResponse(
            id=prediction_id,
            date=prediction_data.date,
            direction=prediction_data.direction,
            reason=prediction_data.reason,
            confidence=prediction_data.confidence,
            created_at=datetime.now()
        )
        
        self.predictions[f"{prediction_data.date}"] = prediction
        return prediction
        
    async def get_prediction(self, date: str) -> Optional[PredictionResponse]:
        """Get prediction for a specific date"""
        return self.predictions.get(date)
        
    async def get_predictions_by_month(self, month: str) -> List[PredictionResponse]:
        """Get all predictions for a specific month (YYYY-MM)"""
        month_predictions = []
        for date_key, prediction in self.predictions.items():
            if date_key.startswith(month):
                month_predictions.append(prediction)
        
        # Sort by date
        month_predictions.sort(key=lambda x: x.date)
        return month_predictions
        
    async def create_accuracy_record(self, accuracy_data: AccuracyRecordCreate) -> AccuracyRecordResponse:
        """Create a new accuracy record"""
        record_id = str(uuid.uuid4())
        record = AccuracyRecordResponse(
            id=record_id,
            date=accuracy_data.date,
            predicted_direction=accuracy_data.predicted_direction,
            actual_direction=accuracy_data.actual_direction,
            is_correct=accuracy_data.is_correct,
            created_at=datetime.now()
        )
        
        self.accuracy_records[accuracy_data.date] = record
        return record
        
    async def get_accuracy_record(self, date: str) -> Optional[AccuracyRecordResponse]:
        """Get accuracy record for a specific date"""
        return self.accuracy_records.get(date)
        
    async def get_recent_accuracy_records(self, limit: int = 7) -> List[AccuracyRecordResponse]:
        """Get recent accuracy records"""
        records = list(self.accuracy_records.values())
        records.sort(key=lambda x: x.date, reverse=True)
        return records[:limit]
        
    async def create_monthly_report(self, report_data: MonthlyReportCreate) -> MonthlyReportResponse:
        """Create or update monthly report"""
        report_id = str(uuid.uuid4())
        report = MonthlyReportResponse(
            id=report_id,
            month=report_data.month,
            total_predictions=report_data.total_predictions,
            correct_predictions=report_data.correct_predictions,
            accuracy=report_data.accuracy,
            up_accuracy=report_data.up_accuracy,
            down_accuracy=report_data.down_accuracy,
            current_streak=report_data.current_streak,
            best_streak=report_data.best_streak,
            created_at=datetime.now()
        )
        
        self.monthly_reports[report_data.month] = report
        return report
        
    async def get_monthly_report(self, month: str) -> Optional[MonthlyReportResponse]:
        """Get monthly report for a specific month"""
        return self.monthly_reports.get(month)
        
    async def create_activity_log(self, log_data: ActivityLogCreate) -> ActivityLogResponse:
        """Create a new activity log entry"""
        log_id = str(uuid.uuid4())
        log = ActivityLogResponse(
            id=log_id,
            type=log_data.type,
            description=log_data.description,
            created_at=datetime.now()
        )
        
        self.activity_logs.append(log)
        return log
        
    async def get_recent_activity_logs(self, limit: int = 10) -> List[ActivityLogResponse]:
        """Get recent activity logs"""
        logs = sorted(self.activity_logs, key=lambda x: x.created_at, reverse=True)
        return logs[:limit]
        
    async def get_prediction_stats(self, month: str) -> Dict[str, int]:
        """Get prediction statistics for a month"""
        predictions = await self.get_predictions_by_month(month)
        total = len(predictions)
        up_count = len([p for p in predictions if p.direction == Direction.UP])
        down_count = total - up_count
        
        return {
            "total_predictions": total,
            "up_predictions": up_count,
            "down_predictions": down_count
        }
        
    async def get_accuracy_stats(self, month: str) -> Dict[str, int]:
        """Get accuracy statistics for a month"""
        accuracy_records = []
        for date_key, record in self.accuracy_records.items():
            if date_key.startswith(month):
                accuracy_records.append(record)
                
        if not accuracy_records:
            return {
                "total_checked": 0,
                "correct_predictions": 0,
                "accuracy_percentage": 0,
                "up_accuracy": 0,
                "down_accuracy": 0
            }
            
        total_checked = len(accuracy_records)
        correct = len([r for r in accuracy_records if r.is_correct])
        accuracy_percentage = int((correct / total_checked) * 100) if total_checked > 0 else 0
        
        up_records = [r for r in accuracy_records if r.predicted_direction == Direction.UP]
        up_correct = len([r for r in up_records if r.is_correct])
        up_accuracy = int((up_correct / len(up_records)) * 100) if up_records else 0
        
        down_records = [r for r in accuracy_records if r.predicted_direction == Direction.DOWN]
        down_correct = len([r for r in down_records if r.is_correct])
        down_accuracy = int((down_correct / len(down_records)) * 100) if down_records else 0
        
        return {
            "total_checked": total_checked,
            "correct_predictions": correct,
            "accuracy_percentage": accuracy_percentage,
            "up_accuracy": up_accuracy,
            "down_accuracy": down_accuracy
        }