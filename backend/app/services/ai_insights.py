import google.generativeai as genai
from typing import List, Dict, Any
import json
import logging

from app.config import settings
from app.db.models import AIInsight

logger = logging.getLogger(__name__)


class AIInsightsService:
    """Service for generating AI-powered insights using Google Gemini."""

    def __init__(self):
        self.model = None
        self._initialize()

    def _initialize(self):
        """Initialize Gemini AI client."""
        if settings.GOOGLE_AI_API_KEY:
            genai.configure(api_key=settings.GOOGLE_AI_API_KEY)
            self.model = genai.GenerativeModel(settings.GEMINI_MODEL)
        else:
            logger.warning("Google AI API key not configured")

    async def generate_insights(
        self, metrics: Dict[str, Any], historical_data: Dict[str, Any] = None
    ) -> List[AIInsight]:
        """Generate AI insights based on metrics data."""
        if not self.model:
            # Return default insights if AI not configured
            return self._get_default_insights(metrics)

        try:
            prompt = self._build_prompt(metrics, historical_data)
            response = self.model.generate_content(prompt)

            # Parse response
            insights = self._parse_response(response.text)
            return insights

        except Exception as e:
            logger.error(f"Error generating AI insights: {e}")
            return self._get_default_insights(metrics)

    def _build_prompt(
        self, metrics: Dict[str, Any], historical_data: Dict[str, Any] = None
    ) -> str:
        """Build prompt for Gemini AI."""
        prompt = f"""You are a product analytics expert. Analyze the following metrics and provide actionable insights.

Current Metrics:
- Daily Active Users (DAU): {metrics.get('dau', {}).get('value', 0)} ({metrics.get('dau', {}).get('change', 0)}% change)
- Monthly Active Users (MAU): {metrics.get('mau', {}).get('value', 0)} ({metrics.get('mau', {}).get('change', 0)}% change)
- Churn Rate: {metrics.get('churn', {}).get('value', 0)}% ({metrics.get('churn', {}).get('change', 0)}% change)
- Engagement Score: {metrics.get('engagement', {}).get('value', 0)} ({metrics.get('engagement', {}).get('change', 0)}% change)

Generate exactly 4 insights in the following JSON format:
[
  {{
    "type": "positive|warning|info",
    "title": "Short title (max 5 words)",
    "description": "Detailed description explaining the insight (1-2 sentences)",
    "action": "Specific recommended action (1 sentence)",
    "confidence": 0.8
  }}
]

Guidelines:
- "positive" for good trends or achievements
- "warning" for concerning metrics or risks
- "info" for neutral observations or opportunities
- Be specific and actionable
- Focus on product growth, retention, and engagement

Return ONLY the JSON array, no additional text."""

        return prompt

    def _parse_response(self, response_text: str) -> List[AIInsight]:
        """Parse Gemini response into insights."""
        try:
            # Clean response
            text = response_text.strip()
            if text.startswith("```json"):
                text = text[7:]
            if text.startswith("```"):
                text = text[3:]
            if text.endswith("```"):
                text = text[:-3]

            # Parse JSON
            insights_data = json.loads(text)

            insights = []
            for item in insights_data:
                insight = AIInsight(
                    type=item.get("type", "info"),
                    title=item.get("title", "Insight"),
                    description=item.get("description", ""),
                    action=item.get("action", "Review metrics"),
                    confidence=item.get("confidence", 0.8),
                )
                insights.append(insight)

            return insights

        except json.JSONDecodeError as e:
            logger.error(f"Failed to parse AI response: {e}")
            return self._get_default_insights({})

    def _get_default_insights(self, metrics: Dict[str, Any]) -> List[AIInsight]:
        """Get default insights when AI is not available."""
        dau = metrics.get("dau", {})
        churn = metrics.get("churn", {})
        engagement = metrics.get("engagement", {})

        insights = []

        # DAU insight
        if dau.get("change", 0) > 0:
            insights.append(
                AIInsight(
                    type="positive",
                    title="Strong User Growth",
                    description=f"DAU increased by {abs(dau.get('change', 0))}% in the last 30 days, indicating healthy user acquisition.",
                    action="Continue current growth strategies",
                    confidence=0.85,
                )
            )
        else:
            insights.append(
                AIInsight(
                    type="warning",
                    title="User Growth Declining",
                    description=f"DAU decreased by {abs(dau.get('change', 0))}%. Consider reviewing acquisition channels.",
                    action="Analyze user drop-off points",
                    confidence=0.85,
                )
            )

        # Churn insight
        churn_value = churn.get("value", 5)
        if churn_value > 5:
            insights.append(
                AIInsight(
                    type="warning",
                    title="Monitor Churn Rate",
                    description=f"Current churn rate is {churn_value}%. Consider implementing retention strategies.",
                    action="Launch user feedback survey",
                    confidence=0.8,
                )
            )
        else:
            insights.append(
                AIInsight(
                    type="positive",
                    title="Low Churn Rate",
                    description=f"Churn rate of {churn_value}% indicates good user retention.",
                    action="Document successful retention tactics",
                    confidence=0.8,
                )
            )

        # Engagement insight
        engagement_value = engagement.get("value", 50)
        if engagement_value >= 70:
            insights.append(
                AIInsight(
                    type="positive",
                    title="High Engagement",
                    description=f"Engagement score of {engagement_value}/100 shows strong product-market fit.",
                    action="Identify and replicate engagement drivers",
                    confidence=0.85,
                )
            )
        else:
            insights.append(
                AIInsight(
                    type="info",
                    title="Engagement Opportunity",
                    description=f"Engagement score is {engagement_value}/100. There's room for improvement.",
                    action="A/B test new engagement features",
                    confidence=0.75,
                )
            )

        # Additional insight
        insights.append(
            AIInsight(
                type="info",
                title="Data Collection Active",
                description="Analytics tracking is functioning correctly. Review data quality regularly.",
                action="Schedule weekly metrics review",
                confidence=0.9,
            )
        )

        return insights

    async def generate_funnel_insights(
        self, funnel_data: Dict[str, Any]
    ) -> List[AIInsight]:
        """Generate insights specifically for funnel analysis."""
        if not self.model:
            return [
                AIInsight(
                    type="info",
                    title="Funnel Analysis",
                    description="Review conversion rates at each funnel step to identify drop-off points.",
                    action="Focus on steps with highest drop-off",
                    confidence=0.8,
                )
            ]

        try:
            prompt = f"""Analyze this conversion funnel and provide 2-3 specific insights:

Funnel: {funnel_data.get('name', 'Unknown')}
Steps:
{json.dumps(funnel_data.get('steps', []), indent=2)}

Provide insights in JSON format:
[{{"type": "positive|warning|info", "title": "...", "description": "...", "action": "...", "confidence": 0.8}}]

Focus on:
- Biggest drop-off points
- Conversion rate improvements
- Time-based optimizations

Return ONLY the JSON array."""

            response = self.model.generate_content(prompt)
            return self._parse_response(response.text)

        except Exception as e:
            logger.error(f"Error generating funnel insights: {e}")
            return []
